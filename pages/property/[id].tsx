// pages/property/[id].tsx
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  description: string;
  image: string;
}

export default function PropertyDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProperty = async () => {
      try {
        const res = await fetch(`/api/properties/${id}`); // Replace with your real API endpoint
        if (!res.ok) throw new Error("Failed to fetch property");
        const data: Property = await res.json();
        setProperty(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading property...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!property) return <p className="text-center mt-10">Property not found</p>;

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={property.image}
          alt={property.title}
          className="w-full md:w-1/2 h-96 object-cover rounded-lg"
        />
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
          <p className="text-gray-600 mb-2">{property.location}</p>
          <p className="text-green-600 font-bold text-xl mb-4">
            ${property.price.toLocaleString()}
          </p>
          <p className="text-gray-700">{property.description}</p>
        </div>
      </div>
    </div>
  );
}
