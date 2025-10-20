import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import IngredientSelector from "@/components/IngredientSelector";
import DrinkPreview from "@/components/DrinkPreview";
import PaymentModal from "@/components/PaymentModal";
import IngredientRecommendationCard from "@/components/IngredientRecommendationCard";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const mockIngredients = {
  base: [
    { id: "water", name: "Water", calories: 0, price: 0, category: "Base" },
    { id: "coconut-water", name: "Coconut Water", calories: 45, price: 0.5, category: "Base" },
    { id: "almond-milk", name: "Almond Milk", calories: 30, price: 0.5, category: "Base" },
  ],
  protein: [
    { id: "whey", name: "Whey Protein", calories: 120, price: 1.5, category: "Protein" },
    { id: "plant", name: "Plant Protein", calories: 110, price: 1.5, category: "Protein" },
    { id: "collagen", name: "Collagen", calories: 70, price: 2.0, category: "Protein" },
  ],
  supplements: [
    { id: "creatine", name: "Creatine", calories: 0, price: 1.0, category: "Supplement" },
    { id: "bcaa", name: "BCAAs", calories: 10, price: 1.2, category: "Supplement" },
    { id: "caffeine", name: "Caffeine", calories: 5, price: 0.8, category: "Supplement" },
    { id: "electrolytes", name: "Electrolytes", calories: 5, price: 0.7, category: "Supplement" },
  ],
  flavors: [
    { id: "berry", name: "Berry Blast", calories: 10, price: 0.3, category: "Flavor" },
    { id: "citrus", name: "Citrus Punch", calories: 10, price: 0.3, category: "Flavor" },
    { id: "tropical", name: "Tropical Mix", calories: 15, price: 0.3, category: "Flavor" },
    { id: "vanilla", name: "Vanilla", calories: 20, price: 0.4, category: "Flavor" },
  ],
};

const allIngredients = [
  ...mockIngredients.base,
  ...mockIngredients.protein,
  ...mockIngredients.supplements,
  ...mockIngredients.flavors,
];

export default function Builder() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["water"]);
  const [showPayment, setShowPayment] = useState(false);
  const [showSuggestion, setShowSuggestion] = useState(true);
  const { toast } = useToast();

  const toggleIngredient = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const handleAddSuggestedIngredient = () => {
    // Add electrolytes based on Garmin recommendation
    if (!selectedIds.includes("electrolytes")) {
      setSelectedIds(prev => [...prev, "electrolytes"]);
      toast({
        title: "Ingredient added",
        description: "Electrolytes have been added to your drink.",
      });
    }
    setShowSuggestion(false);
  };

  const selectedIngredients = allIngredients.filter(ing =>
    selectedIds.includes(ing.id)
  );

  const totalCalories = selectedIngredients.reduce((sum, ing) => sum + ing.calories, 0);
  const totalPrice = 2.99 + selectedIngredients.reduce((sum, ing) => sum + ing.price, 0);

  const handleOrderNow = () => {
    setShowPayment(true);
  };

  const handlePayment = () => {
    toast({
      title: "Payment Successful!",
      description: `Your custom drink is being prepared. Check the vending machine.`,
    });
    console.log("Payment processed for custom drink", selectedIngredients);
    setShowPayment(false);
  };

  return (
    <div className="pb-20">
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="font-heading font-bold text-3xl mb-2">
          Build Your Drink
        </h1>
        <p className="text-muted-foreground mb-6">
          Create a custom drink tailored to your needs
        </p>

        {showSuggestion && (
          <div className="mb-6">
            <IngredientRecommendationCard
              ingredient="Electrolytes"
              reason="Your Garmin shows you've burned 450 calories in the last hour."
              benefit="Electrolytes will help restore minerals lost through sweat"
              source="garmin"
              onAdd={handleAddSuggestedIngredient}
              onDismiss={() => setShowSuggestion(false)}
            />
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Tabs defaultValue="base" className="w-full">
              <TabsList className="w-full grid grid-cols-4 mb-4">
                <TabsTrigger value="base" data-testid="tab-base">Base</TabsTrigger>
                <TabsTrigger value="protein" data-testid="tab-protein">Protein</TabsTrigger>
                <TabsTrigger value="supplements" data-testid="tab-supplements">Supplements</TabsTrigger>
                <TabsTrigger value="flavors" data-testid="tab-flavors">Flavors</TabsTrigger>
              </TabsList>

              <TabsContent value="base" className="space-y-2">
                {mockIngredients.base.map(ingredient => (
                  <IngredientSelector
                    key={ingredient.id}
                    ingredient={ingredient}
                    selected={selectedIds.includes(ingredient.id)}
                    onToggle={toggleIngredient}
                  />
                ))}
              </TabsContent>

              <TabsContent value="protein" className="space-y-2">
                {mockIngredients.protein.map(ingredient => (
                  <IngredientSelector
                    key={ingredient.id}
                    ingredient={ingredient}
                    selected={selectedIds.includes(ingredient.id)}
                    onToggle={toggleIngredient}
                  />
                ))}
              </TabsContent>

              <TabsContent value="supplements" className="space-y-2">
                {mockIngredients.supplements.map(ingredient => (
                  <IngredientSelector
                    key={ingredient.id}
                    ingredient={ingredient}
                    selected={selectedIds.includes(ingredient.id)}
                    onToggle={toggleIngredient}
                  />
                ))}
              </TabsContent>

              <TabsContent value="flavors" className="space-y-2">
                {mockIngredients.flavors.map(ingredient => (
                  <IngredientSelector
                    key={ingredient.id}
                    ingredient={ingredient}
                    selected={selectedIds.includes(ingredient.id)}
                    onToggle={toggleIngredient}
                  />
                ))}
              </TabsContent>
            </Tabs>
          </div>

          <div>
            <DrinkPreview
              ingredients={selectedIngredients.map(i => i.name)}
              totalCalories={totalCalories}
              totalPrice={totalPrice}
            />
            <Button
              className="w-full mt-4"
              size="lg"
              onClick={handleOrderNow}
              data-testid="button-order-custom-drink"
            >
              Order Now
            </Button>
          </div>
        </div>
      </div>

      <PaymentModal
        open={showPayment}
        onOpenChange={setShowPayment}
        drinkName="Custom Drink"
        price={totalPrice}
        image="🥤"
        onPay={handlePayment}
      />
    </div>
  );
}
