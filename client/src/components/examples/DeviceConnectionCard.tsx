import DeviceConnectionCard from "../DeviceConnectionCard";
import { SiGarmin } from "react-icons/si";

export default function DeviceConnectionCardExample() {
  return (
    <div className="p-4 space-y-3 max-w-md">
      <DeviceConnectionCard
        name="Garmin"
        icon={<SiGarmin className="w-6 h-6 text-blue-500" />}
        connected={true}
        lastSync="5 min ago"
        onDisconnect={() => console.log("Disconnecting Garmin")}
      />
      <DeviceConnectionCard
        name="Whoop"
        icon={<div className="text-2xl">⌚</div>}
        connected={false}
        onConnect={() => console.log("Connecting Whoop")}
      />
    </div>
  );
}
