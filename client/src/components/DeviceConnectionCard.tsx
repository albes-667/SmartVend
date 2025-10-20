import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle } from "lucide-react";

interface DeviceConnectionCardProps {
  name: string;
  icon: React.ReactNode;
  connected: boolean;
  lastSync?: string;
  onConnect?: () => void;
  onDisconnect?: () => void;
}

export default function DeviceConnectionCard({
  name,
  icon,
  connected,
  lastSync,
  onConnect,
  onDisconnect,
}: DeviceConnectionCardProps) {
  return (
    <Card className="p-4" data-testid={`card-device-${name.toLowerCase()}`}>
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center">
          {icon}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold mb-1">{name}</h3>
          {connected ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="w-3 h-3 text-chart-3" />
              <span>Synced {lastSync}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Circle className="w-3 h-3" />
              <span>Not connected</span>
            </div>
          )}
        </div>
        
        {connected ? (
          <Button
            size="sm"
            variant="outline"
            onClick={onDisconnect}
            data-testid={`button-disconnect-${name.toLowerCase()}`}
          >
            Disconnect
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={onConnect}
            data-testid={`button-connect-${name.toLowerCase()}`}
          >
            Connect
          </Button>
        )}
      </div>
    </Card>
  );
}
