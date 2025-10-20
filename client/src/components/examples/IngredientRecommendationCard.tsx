import IngredientRecommendationCard from "../IngredientRecommendationCard";

export default function IngredientRecommendationCardExample() {
  return (
    <div className="p-4 max-w-md">
      <IngredientRecommendationCard
        ingredient="Extra Protein"
        reason="Your Whoop data shows high muscle strain from today's workout."
        benefit="20g of protein will help with muscle recovery and growth"
        source="whoop"
        onAdd={() => console.log("Added extra protein")}
        onDismiss={() => console.log("Dismissed suggestion")}
      />
    </div>
  );
}
