import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ProgramCardProps {
  title: string;
  description: string;
  imageUrl: string;
  iconColor: string;
  icon: React.ReactNode;
  category: string;
  href: string;
}

export default function ProgramCard({ 
  title, 
  description, 
  imageUrl, 
  iconColor, 
  icon, 
  category,
  href 
}: ProgramCardProps) {
  return (
    <Card className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group" data-testid={`program-card-${category.toLowerCase()}`}>
      <div className="h-64 relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`program-image-${category.toLowerCase()}`}
        />
        <div className={`absolute inset-0 ${iconColor} opacity-20`}></div>
        <div className="absolute top-4 left-4">
          <div className={`bg-white bg-opacity-90 text-${iconColor.replace('bg-', '').replace('-600', '-600')} px-3 py-1 rounded-full text-sm font-semibold flex items-center`}>
            {icon}
            <span className="ml-1">{category}</span>
          </div>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-3" data-testid={`program-title-${category.toLowerCase()}`}>
          {title}
        </h3>
        <p className="text-gray-600 mb-4" data-testid={`program-description-${category.toLowerCase()}`}>
          {description}
        </p>
        <Button 
          variant="link" 
          className={`p-0 h-auto text-${iconColor.replace('bg-', '').replace('-600', '-500')} hover:text-${iconColor.replace('bg-', '').replace('-600', '-600')} font-semibold`}
          data-testid={`program-link-${category.toLowerCase()}`}
        >
          Learn More <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
