import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertDonationSchema, type InsertDonation } from "@shared/schema";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, Phone, Users } from "lucide-react";
import { useEffect, useState } from "react";

// Declare PaystackPop type for TypeScript
declare global {
  interface Window {
    PaystackPop: {
      setup: (config: {
        key: string;
        email: string;
        amount: number;
        currency: string;
        ref: string;
        metadata: Record<string, any>;
        callback: (response: any) => void;
        onClose: () => void;
      }) => {
        openIframe: () => void;
      };
    };
  }
}

// Currency configuration
const CURRENCIES = {
  NGN: { name: "Nigerian Naira", symbol: "₦" },
  USD: { name: "US Dollar", symbol: "$" },
  EUR: { name: "Euro", symbol: "€" },
  GBP: { name: "British Pound", symbol: "£" },
  GHS: { name: "Ghanaian Cedi", symbol: "GH₵" },
  ZAR: { name: "South African Rand", symbol: "R" },
};

export default function Donate() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isPaystackLoaded, setIsPaystackLoaded] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("NGN");

  // Get Paystack public key and configuration
  const { data: paystackConfig } = useQuery({
    queryKey: ["/api/paystack-key"],
    queryFn: async () => {
      const response = await apiRequest("GET", "/api/paystack-key");
      // Parse the response body
      const data = await response.json();
      console.log('Parsed Paystack config:', data);
      return data;
    },
    retry: 3,
    staleTime: 300000,
  }) as { data: { publicKey: string; supportedCurrencies: string[] } };

  const form = useForm<InsertDonation>({
    resolver: zodResolver(insertDonationSchema),
    defaultValues: {
      donorName: "",
      email: "",
      amount: "",
      purpose: "",
      paymentRef: "",
    },
  });

  // Load Paystack script
  useEffect(() => {
    if (document.querySelector('script[src="https://js.paystack.co/v1/inline.js"]')) {
      setIsPaystackLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    script.onload = () => setIsPaystackLoaded(true);
    script.onerror = () => {
      toast({
        title: "Payment system unavailable",
        description: "Unable to load payment system. Please try again later.",
        variant: "destructive",
      });
    };
    document.body.appendChild(script);
    
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [toast]);

  useEffect(() => {
    console.log('Paystack Integration Status:', {
      scriptLoaded: isPaystackLoaded,
      configPresent: !!paystackConfig,
      publicKeyPresent: !!paystackConfig?.publicKey,
      paystackPopAvailable: isPaystackLoaded ? !!window.PaystackPop : false
    });
  }, [isPaystackLoaded, paystackConfig]);
  
const paymentInitMutation = useMutation({
  mutationFn: async (data: InsertDonation) => {
    console.log('Initializing payment with:', {
      ...data,
      currency: selectedCurrency,
    });
    
    const response = await apiRequest(
      "POST", 
      "/api/donate/initialize", 
      { ...data, currency: selectedCurrency }
    );
    
    const responseData = await response.json();
    console.log('Payment init response:', responseData);
    
    if (!responseData.success) {
      throw new Error(responseData.message || 'Payment initialization failed');
    }
    
    return responseData;
  },
  onSuccess: (response: any) => {
    const amount = parseFloat(form.getValues('amount'));
    const amountInCents = Math.round(amount * 100);
    
    try {
      const handler = window.PaystackPop.setup({
        key: paystackConfig?.publicKey || '',
        email: form.getValues('email'),
        amount: amountInCents,
        currency: selectedCurrency,
        ref: response.reference,
        metadata: {
          donor_name: form.getValues('donorName'),
          purpose: form.getValues('purpose') || 'General Fund',
          currency: selectedCurrency,
        },
        callback: function(response: any) {
          verifyPaymentMutation.mutate({ reference: response.reference });
        },
        onClose: function() {
          toast({
            title: "Payment cancelled",
            description: "You can try again anytime.",
            variant: "default",
          });
        }
      });
      
      handler.openIframe();
    } catch (error) {
      console.error('Paystack setup error:', error);
      toast({
        title: "Payment system error",
        description: "Unable to initialize payment. Please try again.",
        variant: "destructive",
      });
    }
  },
  onError: (error: any) => {
    console.error('Payment init error:', error);
    toast({
      title: "Failed to initialize payment",
      description: error.message || "Please try again later.",
      variant: "destructive",
    });
  },
});

  const verifyPaymentMutation = useMutation({
    mutationFn: (data: { reference: string }) => apiRequest("POST", "/api/donate/verify", data),
    onSuccess: (response: any) => {
      if (response.success) {
        toast({
          title: "Payment successful!",
          description: "Thank you for your generous donation. You will receive a receipt via email.",
        });
        form.reset();
        queryClient.invalidateQueries({ queryKey: ["/api/donations"] });
      }
    },
    onError: (error: any) => {
      toast({
        title: "Payment verification failed",
        description: error.message || "Please contact us if you were charged.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertDonation) => {
    if (!data.donorName || !data.email || !data.amount) {
      toast({
        title: "Please fill all required fields",
        description: "Name, email, and amount are required to process your donation.",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(data.amount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid donation amount.",
        variant: "destructive",
      });
      return;
    }

    if (!paystackConfig?.publicKey || !isPaystackLoaded || !window.PaystackPop) {
      toast({
        title: "Payment system loading",
        description: "Please wait a moment for the payment system to load, then try again.",
        variant: "default",
      });
      return;
    }

    console.log("Submitting donation with data:", data);
    console.log("Paystack loaded:", isPaystackLoaded);
    console.log("Paystack public key:", paystackConfig?.publicKey);
    console.log("Form data before mutation:", data);
    paymentInitMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-urgent to-urgent-600 text-white" data-testid="donate-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="donate-hero-title">Support Our Mission</h1>
          <p className="text-xl lg:text-2xl text-urgent-100 max-w-3xl mx-auto" data-testid="donate-hero-description">
            Your donation directly impacts lives through our education, health, and empowerment programs. Every contribution, no matter the size, makes a difference.
          </p>
        </div>
      </section>

      {/* Impact Examples */}
      <section className="py-20 bg-gray-50" data-testid="impact-examples">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="impact-title">Your Impact</h2>
            <p className="text-xl text-gray-600" data-testid="impact-description">
              See how your donation can make a direct difference
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center" data-testid="impact-education">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-xl font-semibold mb-2">₦5,000</h3>
                <p className="text-gray-600">Provides school supplies for a student for one term</p>
              </CardContent>
            </Card>
            
            <Card className="text-center" data-testid="impact-health">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">🏥</div>
                <h3 className="text-xl font-semibold mb-2">₦15,000</h3>
                <p className="text-gray-600">Funds basic healthcare for a family for one month</p>
              </CardContent>
            </Card>
            
            <Card className="text-center" data-testid="impact-empowerment">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">💪</div>
                <h3 className="text-xl font-semibold mb-2">₦25,000</h3>
                <p className="text-gray-600">Sponsors an empowerment program workshop</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-white" data-testid="donation-form-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card data-testid="donation-form-card">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl">Make a Donation</CardTitle>
              <p className="text-gray-600">Choose your preferred donation method below</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="donation-form">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="donorName">Full Name</Label>
                    <Input 
                      id="donorName" 
                      {...form.register("donorName")}
                      className="mt-2"
                      data-testid="input-donor-name"
                    />
                    {form.formState.errors.donorName && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.donorName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      {...form.register("email")}
                      className="mt-2"
                      data-testid="input-donor-email"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="amount">Donation Amount</Label>
                    <Input 
                      id="amount" 
                      {...form.register("amount")}
                      placeholder={`Enter amount in ${CURRENCIES[selectedCurrency as keyof typeof CURRENCIES]?.symbol || '₦'}`}
                      className="mt-2"
                      data-testid="input-amount"
                    />
                    {form.formState.errors.amount && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.amount.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select 
                      value={selectedCurrency} 
                      onValueChange={setSelectedCurrency}
                      data-testid="select-currency"
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(CURRENCIES).map(([code, currency]) => (
                          <SelectItem key={code} value={code}>
                            {currency.symbol} {code} - {currency.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="purpose">Donation Purpose</Label>
                  <Select onValueChange={(value) => form.setValue("purpose", value)} data-testid="select-purpose">
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select program to support" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="education">Education Program</SelectItem>
                      <SelectItem value="health">Health Program</SelectItem>
                      <SelectItem value="empowerment">Empowerment Program</SelectItem>
                      <SelectItem value="general">General Fund</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="paymentRef">Payment Reference (Optional)</Label>
                  <Input 
                    id="paymentRef" 
                    {...form.register("paymentRef")}
                    placeholder="Enter payment reference if available"
                    className="mt-2"
                    data-testid="input-payment-ref"
                  />
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                
                  <Button 
                    type="submit" 
                    className="flex-1 bg-urgent hover:bg-urgent-600 text-white"
                    disabled={paymentInitMutation.isPending || verifyPaymentMutation.isPending}
                    data-testid="button-donate-online"
                  >
                    <CreditCard className="mr-2 h-4 w-4" />
                    {paymentInitMutation.isPending ? "Processing..." : 
                    `Donate ${CURRENCIES[selectedCurrency as keyof typeof CURRENCIES]?.symbol || '₦'}`}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => window.open("tel:+2349037454858")}
                    data-testid="button-donate-phone"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call to Donate
                  </Button>
                </div>
                
                <p className="text-sm text-gray-500 text-center mt-4" data-testid="payment-security-note">
                  Secure payments powered by Paystack. Your information is protected.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Donation Methods */}
      <section className="py-20 bg-gray-50" data-testid="donation-methods">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="donation-methods-title">Other Ways to Give</h2>
            <p className="text-xl text-gray-600" data-testid="donation-methods-description">
              Choose the method that works best for you
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card data-testid="method-bank-transfer">
              <CardContent className="p-8 text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CreditCard className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Bank Transfer</h3>
                <p className="text-gray-600 mb-4">
                  Contact us for bank account details to make a direct transfer
                </p>
                <Button variant="outline" data-testid="button-bank-info">
                  Get Bank Info
                </Button>
              </CardContent>
            </Card>
            
            <Card data-testid="method-phone-donation">
              <CardContent className="p-8 text-center">
                <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Phone Donation</h3>
                <p className="text-gray-600 mb-4">
                  Call us directly to make a donation over the phone
                </p>
                <Button variant="outline" data-testid="button-call-donate">
                  Call Now
                </Button>
              </CardContent>
            </Card>
            
            <Card data-testid="method-in-person">
              <CardContent className="p-8 text-center">
                <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">In-Person</h3>
                <p className="text-gray-600 mb-4">
                  Visit our office in Surulere to make a donation in person
                </p>
                <Button variant="outline" data-testid="button-visit-office">
                  Get Directions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
