import { useState } from "react";
import HealthStatCard from "@/components/HealthStatCard";
import DeviceConnectionCard from "@/components/DeviceConnectionCard";
import { Heart, Activity, Zap, Moon } from "lucide-react";
import { SiGarmin } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const mockDevices = [
  { name: "Garmin", icon: <SiGarmin className="w-6 h-6 text-blue-500" />, connected: true, lastSync: "5 min ago" },
  { name: "Whoop", icon: <div className="text-2xl">⌚</div>, connected: true, lastSync: "10 min ago" },
  { name: "Samsung Ring", icon: <div className="text-2xl">💍</div>, connected: false },
];

export default function Health() {
  const [devices, setDevices] = useState(mockDevices);
  const { toast } = useToast();

  const handleConnect = (name: string) => {
    setDevices(prev =>
      prev.map(d =>
        d.name === name ? { ...d, connected: true, lastSync: "just now" } : d
      )
    );
    toast({
      title: "Device connected",
      description: `${name} has been successfully connected.`,
    });
    console.log(`Connecting ${name}`);
  };

  const handleDisconnect = (name: string) => {
    setDevices(prev =>
      prev.map(d =>
        d.name === name ? { ...d, connected: false, lastSync: undefined } : d
      )
    );
    toast({
      title: "Device disconnected",
      description: `${name} has been disconnected.`,
    });
    console.log(`Disconnecting ${name}`);
  };

  return (
    <div className="pb-20">
      <div className="max-w-3xl mx-auto p-4">
        <h1 className="font-heading font-bold text-3xl mb-2">
          Health Metrics
        </h1>
        <p className="text-muted-foreground mb-6">
          Track your health data and get personalized recommendations
        </p>

        <section className="mb-8">
          <h2 className="font-heading font-semibold text-xl mb-4">
            Today's Stats
          </h2>
          <div className="grid grid-cols-2 gap-4">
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
              icon={<Activity className="w-5 h-5 text-primary" />}
            />
            <HealthStatCard
              label="Strain"
              value="12.3"
              source="whoop"
              icon={<Zap className="w-5 h-5 text-primary" />}
            />
            <HealthStatCard
              label="Sleep"
              value="7.5h"
              source="garmin"
              trend="up"
              icon={<Moon className="w-5 h-5 text-primary" />}
            />
          </div>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl mb-4">
            Connected Devices
          </h2>
          <div className="space-y-3">
            {devices.map(device => (
              <DeviceConnectionCard
                key={device.name}
                {...device}
                onConnect={() => handleConnect(device.name)}
                onDisconnect={() => handleDisconnect(device.name)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
