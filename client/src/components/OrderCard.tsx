import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Package, Clock, CheckCircle2 } from "lucide-react";

interface OrderCardProps {
  id: string;
  drinkName: string;
  price: number;
  status: "pending" | "ready" | "completed";
  timestamp: string;
  onReorder?: (id: string) => void;
}

const statusConfig = {
  pending: { label: "Preparing", icon: Clock, color: "bg-chart-4 text-white" },
  ready: { label: "Ready", icon: Package, color: "bg-chart-3 text-white" },
  completed: { label: "Completed", icon: CheckCircle2, color: "bg-muted text-muted-foreground" },
};

export default function OrderCard({
  id,
  drinkName,
  price,
  status,
  timestamp,
  onReorder,
}: OrderCardProps) {
  const StatusIcon = statusConfig[status].icon;
  
  return (
    <Card className="p-4" data-testid={`card-order-${id}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center">
          <Package className="w-6 h-6 text-primary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="font-semibold" data-testid={`text-order-name-${id}`}>
                {drinkName}
              </h3>
              <p className="text-sm text-muted-foreground">{timestamp}</p>
            </div>
            <Badge className={statusConfig[status].color}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {statusConfig[status].label}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="font-mono font-semibold">${price.toFixed(2)}</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onReorder?.(id)}
              data-testid={`button-reorder-${id}`}
            >
              Reorder
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
