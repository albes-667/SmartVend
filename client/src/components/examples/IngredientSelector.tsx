import IngredientSelector from "../IngredientSelector";
import { useState } from "react";

export default function IngredientSelectorExample() {
  const [selected, setSelected] = useState(false);
  
  const ingredient = {
    id: "whey-protein",
    name: "Whey Protein",
    calories: 120,
    price: 1.50,
    category: "Protein",
  };

  return (
    <div className="p-4 max-w-md">
      <IngredientSelector
        ingredient={ingredient}
        selected={selected}
        onToggle={() => setSelected(!selected)}
      />
    </div>
  );
}
