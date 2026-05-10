import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Maximize, MapPin, Heart } from "lucide-react";
import Link from "next/link";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";

type Property = Tables<"properties">;

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-US").format(num);
  };

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300">
      <Link href={`/properties/${property.id}`}>
        <div className="relative h-64 overflow-hidden">
          <img
            src={property.images?.[0] || "/placeholder-property.jpg"}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {property.featured && (
            <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
          
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm hover:bg-card"
            onClick={(e) => {
              e.preventDefault();
              // Handle save functionality
            }}
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </Link>

      <CardContent className="p-6">
        <Link href={`/properties/${property.id}`}>
          <div className="space-y-3">
            <div>
              <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                {property.title}
              </h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <MapPin className="h-3.5 w-3.5" />
                <span>{property.city}, {property.state}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                <span>{property.bedrooms} Beds</span>
              </div>
              <div className="flex items-center gap-1">
                <Bath className="h-4 w-4" />
                <span>{property.bathrooms} Baths</span>
              </div>
              <div className="flex items-center gap-1">
                <Maximize className="h-4 w-4" />
                <span>{formatNumber(property.sqft)} sqft</span>
              </div>
            </div>

            <div className="pt-3 border-t border-border">
              <div className="font-serif text-2xl font-bold text-accent">
                {formatPrice(Number(property.price))}
              </div>
            </div>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}