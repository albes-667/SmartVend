import DrinkPreview from "../DrinkPreview";

export default function DrinkPreviewExample() {
  return (
    <div className="p-4 max-w-sm">
      <DrinkPreview
        ingredients={["Whey Protein", "Creatine", "Caffeine", "Berry Flavor"]}
        totalCalories={180}
        totalPrice={6.50}
      />
    </div>
  );
}
