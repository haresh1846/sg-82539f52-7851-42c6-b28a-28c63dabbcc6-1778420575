import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Card } from "@/components/ui/card";
import { MapPin } from "lucide-react";

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  latitude: number;
  longitude: number;
  images: string[];
}

const properties: Property[] = [
  {
    id: "1",
    title: "Oceanfront Estate",
    price: 8950000,
    location: "Malibu, CA",
    bedrooms: 5,
    bathrooms: 6,
    sqft: 6500,
    latitude: 34.0259,
    longitude: -118.7798,
    images: ["/generated/oceanfront-estate-1.png"],
  },
  {
    id: "2",
    title: "Downtown Penthouse",
    price: 4200000,
    location: "New York, NY",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 3200,
    latitude: 40.7589,
    longitude: -73.9851,
    images: ["/generated/downtown-penthouse-1.png"],
  },
  {
    id: "3",
    title: "Mediterranean Villa",
    price: 6750000,
    location: "Miami Beach, FL",
    bedrooms: 6,
    bathrooms: 7,
    sqft: 7800,
    latitude: 25.7907,
    longitude: -80.13,
    images: ["/generated/mediterranean-villa-1.png"],
  },
  {
    id: "4",
    title: "Historic Brownstone",
    price: 3500000,
    location: "Brooklyn, NY",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3800,
    latitude: 40.6782,
    longitude: -73.9442,
    images: ["/generated/historic-brownstone-1.png"],
  },
];

export function PropertyMap() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="h-[600px] w-full bg-muted rounded-lg flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            Explore Properties by Location
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our exclusive listings across prime locations
          </p>
        </div>

        <Card className="overflow-hidden shadow-lg">
          <MapContainer
            center={[37.0902, -95.7129]}
            zoom={4}
            style={{ height: "600px", width: "100%" }}
            className="z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {properties.map((property) => (
              <Marker
                key={property.id}
                position={[property.latitude, property.longitude]}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-serif font-semibold text-lg mb-2">
                      {property.title}
                    </h3>
                    <p className="text-accent font-bold text-xl mb-2">
                      ${property.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground mb-2">
                      {property.location}
                    </p>
                    <div className="flex gap-4 text-sm">
                      <span>{property.bedrooms} beds</span>
                      <span>{property.bathrooms} baths</span>
                      <span>{property.sqft.toLocaleString()} sqft</span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </Card>
      </div>
    </section>
  );
}