import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Zap } from "lucide-react";

interface DrinkCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  supplements: string[];
  calories: number;
  protein: number;
  onAddToCart?: (id: string) => void;
}

export default function DrinkCard({
  id,
  name,
  price,
  image,
  supplements,
  calories,
  protein,
  onAddToCart,
}: DrinkCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate"
      data-testid={`card-drink-${id}`}
    >
      <div className="relative aspect-square bg-gradient-to-br from-muted to-accent rounded-t-lg overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl">{image}</div>
        </div>
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
            ${price.toFixed(2)}
          </Badge>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg mb-2" data-testid={`text-drink-name-${id}`}>
            {name}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {supplements.map((supplement) => (
              <Badge
                key={supplement}
                variant="outline"
                className="text-xs"
              >
                {supplement}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{calories} cal</span>
          <span>•</span>
          <span>{protein}g protein</span>
        </div>
        
        <Button
          onClick={() => onAddToCart?.(id)}
          className="w-full"
          data-testid={`button-add-to-cart-${id}`}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </Card>
  );
}
