import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

interface Ingredient {
  id: string;
  name: string;
  calories: number;
  price: number;
  category: string;
}

interface IngredientSelectorProps {
  ingredient: Ingredient;
  selected: boolean;
  onToggle: (id: string) => void;
}

export default function IngredientSelector({
  ingredient,
  selected,
  onToggle,
}: IngredientSelectorProps) {
  return (
    <Card
      className={`p-3 cursor-pointer transition-all ${
        selected ? "border-2 border-primary ring-1 ring-primary/20" : "hover-elevate"
      }`}
      onClick={() => onToggle(ingredient.id)}
      data-testid={`card-ingredient-${ingredient.id}`}
    >
      <div className="flex items-center gap-3">
        <Checkbox
          checked={selected}
          onCheckedChange={() => onToggle(ingredient.id)}
          data-testid={`checkbox-ingredient-${ingredient.id}`}
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-medium text-sm">{ingredient.name}</h4>
            <Badge variant="secondary" className="text-xs">
              +${ingredient.price.toFixed(2)}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            {ingredient.calories} cal • {ingredient.category}
          </p>
        </div>
      </div>
    </Card>
  );
}
