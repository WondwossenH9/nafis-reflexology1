import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface ReflexZone {
  id: string;
  label: string;
  description: string;
  x: number;
  y: number;
  benefits: string[];
}

const zones: ReflexZone[] = [
  { 
    id: "head", 
    label: "Head & Brain", 
    description: "Controls cognitive function, memory, and mental clarity",
    x: 30, 
    y: 20,
    benefits: ["Improved concentration", "Memory enhancement", "Mental clarity", "Headache relief"]
  },
  { 
    id: "sinuses", 
    label: "Sinuses", 
    description: "Manages sinus pressure and respiratory function",
    x: 40, 
    y: 28,
    benefits: ["Sinus relief", "Better breathing", "Reduced congestion", "Allergy relief"]
  },
  { 
    id: "lungs", 
    label: "Lungs", 
    description: "Supports respiratory health and oxygen flow",
    x: 45, 
    y: 45,
    benefits: ["Improved breathing", "Lung capacity", "Oxygen flow", "Respiratory health"]
  },
  { 
    id: "liver", 
    label: "Liver (Right Foot)", 
    description: "Detoxification and metabolic function",
    x: 55, 
    y: 58,
    benefits: ["Detoxification", "Metabolic support", "Energy levels", "Digestive health"]
  },
  { 
    id: "kidneys", 
    label: "Kidneys", 
    description: "Filtration and fluid balance",
    x: 50, 
    y: 65,
    benefits: ["Fluid balance", "Detoxification", "Blood pressure", "Kidney health"]
  },
  { 
    id: "intestines", 
    label: "Intestines", 
    description: "Digestive health and nutrient absorption",
    x: 48, 
    y: 78,
    benefits: ["Digestive health", "Nutrient absorption", "Gut health", "Regularity"]
  },
  {
    id: "heart",
    label: "Heart",
    description: "Cardiovascular health and circulation",
    x: 35,
    y: 35,
    benefits: ["Heart health", "Circulation", "Blood pressure", "Cardiovascular support"]
  },
  {
    id: "stomach",
    label: "Stomach",
    description: "Digestive function and appetite",
    x: 42,
    y: 52,
    benefits: ["Digestive health", "Appetite regulation", "Stomach comfort", "Acid balance"]
  }
];

export default function ReflexologyChart() {
  const [hoveredZone, setHoveredZone] = useState<ReflexZone | null>(null);
  const [selectedZone, setSelectedZone] = useState<ReflexZone | null>(null);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=900"
          alt="Foot reflexology zones"
          className="rounded-xl shadow-lg w-full h-auto"
          loading="lazy"
        />
        
        {zones.map((zone) => (
          <button
            key={zone.id}
            className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-2 text-xs rounded-full transition-all duration-200 ${
              hoveredZone?.id === zone.id || selectedZone?.id === zone.id
                ? 'bg-brand-pink-600 text-white shadow-lg scale-110'
                : 'bg-white/90 text-gray-700 shadow hover:bg-brand-pink-100 hover:scale-105'
            }`}
            style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
            onMouseEnter={() => setHoveredZone(zone)}
            onMouseLeave={() => setHoveredZone(null)}
            onClick={() => setSelectedZone(selectedZone?.id === zone.id ? null : zone)}
            aria-label={zone.label}
          >
            {zone.label}
          </button>
        ))}
      </div>

      {/* Zone Information Card */}
      {(hoveredZone || selectedZone) && (
        <Card className="mt-6">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {(hoveredZone || selectedZone)?.label}
            </h3>
            <p className="text-gray-600 mb-4">
              {(hoveredZone || selectedZone)?.description}
            </p>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
              <ul className="grid grid-cols-2 gap-2">
                {(hoveredZone || selectedZone)?.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-brand-pink-600 rounded-full mr-2"></span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          Hover over or click on the zones to learn about their benefits
        </p>
      </div>
    </div>
  );
} 