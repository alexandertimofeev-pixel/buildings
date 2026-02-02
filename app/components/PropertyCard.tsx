import Image from "next/image";
import { PriceDisplay } from "./PriceDisplay";
import { type Currency } from "@/app/lib/currency";
import { type Property } from "@/app/lib/data";

interface PropertyCardProps {
  property: Property;
  currency: Currency;
}

export function PropertyCard({ property, currency }: PropertyCardProps) {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative w-full h-48 bg-muted">
        <Image
          src={property.imageUrl}
          alt={property.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{property.name}</h3>
        <div className="flex items-center justify-between mb-2">
          <PriceDisplay amountTHB={property.priceTHB} currency={currency} />
        </div>
        <p className="text-sm text-muted-foreground">
          Площадь: {property.area} м²
        </p>
      </div>
    </div>
  );
}
