import { getCurrency } from "@/app/actions/currency";
import { properties } from "@/app/lib/data";
import { PropertyCard } from "./components/PropertyCard";

export default async function HomePage() {
  const currency = await getCurrency();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} currency={currency} />
        ))}
      </div>
    </div>
  );
}
