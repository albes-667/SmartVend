import RecommendationCard from "../RecommendationCard";

export default function RecommendationCardExample() {
  return (
    <div className="p-4">
      <RecommendationCard
        drinkName="Recovery Pro"
        reason="Your Whoop data shows high strain today. This drink will help with muscle recovery."
        image="🥤"
        onSelect={() => console.log("Selected recommendation")}
        onDismiss={() => console.log("Dismissed recommendation")}
      />
    </div>
  );
}
