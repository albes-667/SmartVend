import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, X, Plus } from "lucide-react";

interface IngredientRecommendationCardProps {
  ingredient: string;
  reason: string;
  benefit: string;
  source: "garmin" | "whoop" | "samsung";
  onAdd?: () => void;
  onDismiss?: () => void;
}

const sourceConfig = {
  garmin: { name: "Garmin", color: "text-blue-500" },
  whoop: { name: "Whoop", color: "text-red-500" },
  samsung: { name: "Samsung Ring", color: "text-purple-500" },
};

export default function IngredientRecommendationCard({
  ingredient,
  reason,
  benefit,
  source,
  onAdd,
  onDismiss,
}: IngredientRecommendationCardProps) {
  return (
    <Card className="overflow-hidden border-l-4 border-l-chart-2">
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-chart-2 flex-shrink-0" />
            <Badge variant="secondary" className="text-xs">
              AI Suggestion
            </Badge>
          </div>
          <Badge variant="outline" className={`text-xs ${sourceConfig[source].color}`}>
            {sourceConfig[source].name}
          </Badge>
        </div>
        
        <div className="mb-3">
          <h3 className="font-semibold mb-1" data-testid="text-ingredient-recommendation">
            Add {ingredient}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">
            {reason}
          </p>
          <div className="flex items-start gap-2 text-sm bg-muted/50 rounded-lg p-2">
            <Plus className="w-4 h-4 text-chart-3 flex-shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{benefit}</span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            onClick={onAdd}
            data-testid="button-add-ingredient-suggestion"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add to Drink
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onDismiss}
            data-testid="button-dismiss-ingredient-suggestion"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
