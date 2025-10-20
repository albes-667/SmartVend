import { Card } from "@/components/ui/card";

interface DrinkPreviewProps {
  ingredients: string[];
  totalCalories: number;
  totalPrice: number;
}

export default function DrinkPreview({
  ingredients,
  totalCalories,
  totalPrice,
}: DrinkPreviewProps) {
  return (
    <Card className="p-6 sticky top-20">
      <h3 className="font-heading font-bold text-lg mb-4">Your Custom Drink</h3>
      
      <div className="relative mb-6">
        <div className="w-full aspect-[3/4] max-w-[200px] mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-primary/40 rounded-t-3xl border-4 border-border">
            <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-primary/60 to-primary/30 rounded-t-3xl" />
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Ingredients</span>
          <span className="font-medium" data-testid="text-ingredient-count">
            {ingredients.length}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Total Calories</span>
          <span className="font-mono font-semibold" data-testid="text-total-calories">
            {totalCalories} cal
          </span>
        </div>
        
        <div className="pt-3 border-t border-border">
          <div className="flex justify-between items-center">
            <span className="font-medium">Total Price</span>
            <span className="text-2xl font-mono font-bold text-primary" data-testid="text-total-price">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
