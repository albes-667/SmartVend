import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { SiGarmin } from "react-icons/si";

interface HealthStatCardProps {
  label: string;
  value: string;
  source: "garmin" | "whoop" | "samsung";
  trend?: "up" | "down";
  icon: React.ReactNode;
}

const sourceConfig = {
  garmin: { name: "Garmin", icon: SiGarmin, color: "text-blue-500" },
  whoop: { name: "Whoop", icon: () => <div className="text-xs font-bold">W</div>, color: "text-red-500" },
  samsung: { name: "Samsung", icon: () => <div className="text-xs font-bold">S</div>, color: "text-purple-500" },
};

export default function HealthStatCard({
  label,
  value,
  source,
  trend,
  icon,
}: HealthStatCardProps) {
  const SourceIcon = sourceConfig[source].icon;
  
  return (
    <Card className="p-4" data-testid={`card-health-${label.toLowerCase().replace(/\s/g, "-")}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-lg bg-primary/10">
          {icon}
        </div>
        <Badge variant="outline" className="text-xs gap-1">
          <SourceIcon className={sourceConfig[source].color} />
          <span className="text-muted-foreground">{sourceConfig[source].name}</span>
        </Badge>
      </div>
      
      <div>
        <p className="text-sm text-muted-foreground mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-mono font-bold" data-testid={`text-stat-value`}>
            {value}
          </p>
          {trend && (
            <div className={trend === "up" ? "text-chart-3" : "text-destructive"}>
              {trend === "up" ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
