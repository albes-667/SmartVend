import DrinkCard from "../DrinkCard";

export default function DrinkCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <DrinkCard
        id="1"
        name="Energy Blast"
        price={4.99}
        image="🥤"
        supplements={["Caffeine", "B-Vitamins", "Taurine"]}
        calories={120}
        protein={5}
        onAddToCart={(id) => console.log(`Added drink ${id} to cart`)}
      />
    </div>
  );
}
