import { Bed, Bath, Maximize2, MapPin, ArrowRight } from "lucide-react";

interface Property {
  image: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  type: string;
}

interface PropertyCardsProps {
  properties: Property[];
}

export default function PropertyCards({ properties }: PropertyCardsProps) {
  if (!properties || properties.length === 0) return null;

  return (
    <section style={{ backgroundColor: "hsl(210 40% 96.1%)" }} className="py-16 px-4">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
        Featured Properties
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {properties.map((property, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            {/* Cover image */}
            <div className="relative aspect-[4/3]">
              <img
                src={property.image}
                alt={property.address}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-sm font-medium text-gray-700 px-3 py-1 rounded-full">
                {property.type}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Address */}
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span className="text-gray-800 font-medium truncate">
                  {property.address}
                </span>
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-4 mb-4 text-gray-600 text-sm">
                <div className="flex items-center gap-1">
                  <Bed className="w-4 h-4" />
                  <span>{property.beds} Beds</span>
                </div>
                <div className="flex items-center gap-1">
                  <Bath className="w-4 h-4" />
                  <span>{property.baths} Baths</span>
                </div>
                <div className="flex items-center gap-1">
                  <Maximize2 className="w-4 h-4" />
                  <span>{property.sqft.toLocaleString()} sqft</span>
                </div>
              </div>

              {/* Arrow button */}
              <div className="flex justify-end">
                <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                  <ArrowRight className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
