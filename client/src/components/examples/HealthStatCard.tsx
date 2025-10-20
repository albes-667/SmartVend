import HealthStatCard from "../HealthStatCard";
import { Heart } from "lucide-react";

export default function HealthStatCardExample() {
  return (
    <div className="p-4 grid grid-cols-2 gap-4 max-w-md">
      <HealthStatCard
        label="Heart Rate"
        value="72 bpm"
        source="garmin"
        trend="down"
        icon={<Heart className="w-5 h-5 text-primary" />}
      />
      <HealthStatCard
        label="Recovery"
        value="85%"
        source="whoop"
        trend="up"
        icon={<div className="w-5 h-5 text-primary">💪</div>}
      />
    </div>
  );
}
