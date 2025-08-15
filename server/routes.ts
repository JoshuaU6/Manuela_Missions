import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertVolunteerSchema, insertDonationSchema } from "@shared/schema";
import { z } from "zod";
import axios from "axios";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get Paystack public key and configuration for frontend
  app.get("/api/paystack-key", (req, res) => {
    res.json({ 
      publicKey: process.env.PAYSTACK_PUBLIC_KEY || '',
      testMode: process.env.NODE_ENV !== 'production',
      supportedCurrencies: ['NGN', 'USD', 'EUR', 'GBP', 'GHS', 'ZAR']
    });
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      res.json({ success: true, contact });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit contact form" 
        });
      }
    }
  });

  // Volunteer registration
  app.post("/api/volunteer", async (req, res) => {
    try {
      const volunteerData = insertVolunteerSchema.parse(req.body);
      const volunteer = await storage.createVolunteer(volunteerData);
      res.json({ success: true, volunteer });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit volunteer registration" 
        });
      }
    }
  });

  // Initialize Paystack payment
  app.post("/api/donate/initialize", async (req, res) => {
    try {
      const donationData = insertDonationSchema.parse(req.body);
      const { currency = 'NGN' } = req.body;
      
      // Convert amount to kobo (Paystack expects amount in kobo)
      const amountInKobo = parseFloat(donationData.amount) * 100;
      
      // Initialize payment with Paystack
      const paystackResponse = await axios.post(
        "https://api.paystack.co/transaction/initialize",
        {
          email: donationData.email,
          amount: amountInKobo,
          currency: currency,
          reference: `MM_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          metadata: {
            donor_name: donationData.donorName,
            purpose: donationData.purpose || "General Fund",
            currency: currency,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (paystackResponse.data.status) {
        // Create donation record with pending status
        const donation = await storage.createDonation({
          ...donationData,
          paymentRef: paystackResponse.data.data.reference,
        });

        res.json({
          success: true,
          authorization_url: paystackResponse.data.data.authorization_url,
          access_code: paystackResponse.data.data.access_code,
          reference: paystackResponse.data.data.reference,
          donation,
        });
      } else {
        res.status(400).json({
          success: false,
          message: "Failed to initialize payment",
        });
      }
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid donation data", 
          errors: error.errors 
        });
      } else {
        console.error("Payment initialization error:", error);
        res.status(500).json({ 
          success: false, 
          message: error.response?.data?.message || "Failed to initialize payment" 
        });
      }
    }
  });

  // Verify Paystack payment
  app.post("/api/donate/verify", async (req, res) => {
    try {
      const { reference } = req.body;
      
      if (!reference) {
        return res.status(400).json({
          success: false,
          message: "Payment reference is required",
        });
      }

      // Verify payment with Paystack
      const paystackResponse = await axios.get(
        `https://api.paystack.co/transaction/verify/${reference}`,
        {
          headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          },
        }
      );

      if (paystackResponse.data.status && paystackResponse.data.data.status === "success") {
        // Update donation status to successful
        const donation = await storage.updateDonationStatusByPaymentRef(
          reference,
          "successful"
        );

        res.json({
          success: true,
          message: "Payment verified successfully",
          donation,
          transaction: paystackResponse.data.data,
        });
      } else {
        res.status(400).json({
          success: false,
          message: "Payment verification failed",
        });
      }
    } catch (error: any) {
      console.error("Payment verification error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to verify payment",
      });
    }
  });

  // Legacy donation endpoint (kept for backward compatibility)
  app.post("/api/donate", async (req, res) => {
    try {
      const donationData = insertDonationSchema.parse(req.body);
      const donation = await storage.createDonation(donationData);
      res.json({ success: true, donation });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid donation data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to process donation" 
        });
      }
    }
  });

  // Get all contacts (admin endpoint)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch contacts" 
      });
    }
  });

  // Get all volunteers (admin endpoint)
  app.get("/api/volunteers", async (req, res) => {
    try {
      const volunteers = await storage.getVolunteers();
      res.json(volunteers);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch volunteers" 
      });
    }
  });

  // Get all donations (admin endpoint)
  app.get("/api/donations", async (req, res) => {
    try {
      const donations = await storage.getDonations();
      res.json(donations);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch donations" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
