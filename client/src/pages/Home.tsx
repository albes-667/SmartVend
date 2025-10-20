import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import DrinkCard from "@/components/DrinkCard";
import RecommendationCard from "@/components/RecommendationCard";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const mockDrinks = [
  {
    id: "1",
    name: "Energy Blast",
    price: 4.99,
    image: "⚡",
    supplements: ["Caffeine", "B-Vitamins", "Taurine"],
    calories: 120,
    protein: 5,
  },
  {
    id: "2",
    name: "Recovery Pro",
    price: 5.49,
    image: "💪",
    supplements: ["BCAAs", "Glutamine", "Electrolytes"],
    calories: 90,
    protein: 15,
  },
  {
    id: "3",
    name: "Hydration Plus",
    price: 3.99,
    image: "💧",
    supplements: ["Electrolytes", "Minerals", "Vitamin C"],
    calories: 45,
    protein: 0,
  },
  {
    id: "4",
    name: "Pre-Workout Max",
    price: 5.99,
    image: "🔥",
    supplements: ["Creatine", "Beta-Alanine", "Caffeine"],
    calories: 150,
    protein: 8,
  },
  {
    id: "5",
    name: "Protein Shake",
    price: 6.49,
    image: "🥤",
    supplements: ["Whey Protein", "Creatine"],
    calories: 200,
    protein: 25,
  },
  {
    id: "6",
    name: "Focus Blend",
    price: 4.49,
    image: "🧠",
    supplements: ["L-Theanine", "Caffeine", "Ginseng"],
    calories: 80,
    protein: 3,
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showRecommendation, setShowRecommendation] = useState(true);
  const { toast } = useToast();

  const handleAddToCart = (id: string) => {
    const drink = mockDrinks.find(d => d.id === id);
    toast({
      title: "Added to cart",
      description: `${drink?.name} has been added to your cart.`,
    });
    console.log(`Added drink ${id} to cart`);
  };

  const handleAddRecommendation = () => {
    toast({
      title: "Added to cart",
      description: "Recovery Pro has been added to your cart.",
    });
    setShowRecommendation(false);
  };

  return (
    <div className="pb-20">
      <div className="sticky top-16 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="p-4 max-w-7xl mx-auto">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search drinks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-drinks"
              />
            </div>
            <Button size="icon" variant="outline" data-testid="button-filter">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {showRecommendation && (
          <section>
            <h2 className="font-heading font-bold text-2xl mb-4">
              Recommended for You
            </h2>
            <RecommendationCard
              drinkName="Recovery Pro"
              reason="Your Whoop data shows high strain today. This drink will help with muscle recovery."
              image="💪"
              onAdd={handleAddRecommendation}
              onDismiss={() => setShowRecommendation(false)}
            />
          </section>
        )}

        <section>
          <h2 className="font-heading font-bold text-2xl mb-4">
            Popular Drinks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockDrinks
              .filter(drink =>
                drink.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((drink) => (
                <DrinkCard
                  key={drink.id}
                  {...drink}
                  onAddToCart={handleAddToCart}
                />
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
