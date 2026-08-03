import Image from 'next/image';
// Import the new icons you'll need
import { ShieldCheck, Check, Home, Car, Plane } from 'lucide-react';

// Step 1: Define the possible insurance types for type safety
export type PlanType = 'auto' | 'travel' | 'health';

// Step 2: Update the Plan type to include the 'type' property
export type Plan = {
  type: PlanType; // This is the new, crucial property
  name: string;
  key_features: string[];
  premium_starts_at: string;
};

// Step 3: Create a configuration object to map types to assets
// This makes the code clean and easy to expand later
const insuranceTypeConfig = {
  health: {
    logo: '/health_logo.png', // Assuming you have this file
    Icon: Home,
  },
  auto: {
    logo: '/auto_logo.png', // You will need to add this image to your /public folder
    Icon: Car,
  },
  travel: {
    logo: '/travel_logo.png', // You will need to add this image to your /public folder
    Icon: Plane,
  },
};

// The updated component
const InsurancePlanCard = ({ plan }: { plan: Plan }) => {
  // Step 4: Look up the correct logo and icon using the plan's type
  // We default to 'health' if an unknown type is somehow passed
  const config = insuranceTypeConfig[plan.type] || insuranceTypeConfig.health;

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 border border-gray-200 w-full mt-2">
      <div className="flex justify-center items-center mb-4">
        {/* The 'src' is now dynamic, based on the plan's type */}
        <Image src={config.logo} alt={`${plan.name} Logo`} width={120} height={40} />
      </div>
      <div className="flex justify-between items-center border-t border-gray-200 pt-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-blue-600" size={20} />
          <span className="font-Urbanist text-gray-800">{plan.name}</span>
        </div>
        <div className="flex items-center gap-2">
          {/* The Icon component is now dynamic */}
          <config.Icon className="text-gray-500" size={20} />
          <span className="font-Urbanist text-gray-800">{plan.premium_starts_at}</span>
        </div>
      </div>
      <ul className="mt-4 space-y-2">
        {plan.key_features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <Check className="text-green-500" size={18} />
            <span className="text-gray-600 text-sm">{feature}</span>
          </li>
        ))}
      </ul>
      <div className="flex gap-3 mt-5">
        <button className="cursor-pointer flex-1 bg-gray-200 text-gray-700 font-Urbanist py-2 px-4 rounded-lg hover:bg-gray-300">
          View Plan
        </button>
        <button className="cursor-pointer flex-1 bg-orange-500 text-white font-Urbanist py-2 px-4 rounded-lg hover:bg-orange-600">
          Select Plan
        </button>
      </div>
    </div>
  );
};

export default InsurancePlanCard;