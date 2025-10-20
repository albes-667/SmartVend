import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, X } from "lucide-react";

interface RecommendationCardProps {
  drinkName: string;
  reason: string;
  image: string;
  onSelect?: () => void;
  onDismiss?: () => void;
}

export default function RecommendationCard({
  drinkName,
  reason,
  image,
  onSelect,
  onDismiss,
}: RecommendationCardProps) {
  return (
    <Card className="overflow-hidden border-l-4 border-l-primary">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center text-3xl">
            {image}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
              <Badge variant="secondary" className="text-xs">
                AI Recommended
              </Badge>
            </div>
            
            <h3 className="font-semibold mb-1" data-testid="text-recommendation-name">
              {drinkName}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {reason}
            </p>
            
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={onSelect}
                data-testid="button-select-recommendation"
              >
                Order Now
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={onDismiss}
                data-testid="button-dismiss-recommendation"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
