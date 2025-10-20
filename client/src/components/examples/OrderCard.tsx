import OrderCard from "../OrderCard";

export default function OrderCardExample() {
  return (
    <div className="p-4 space-y-3 max-w-md">
      <OrderCard
        id="1"
        drinkName="Energy Blast"
        price={4.99}
        status="ready"
        timestamp="2 min ago"
        onReorder={(id) => console.log(`Reordering ${id}`)}
      />
      <OrderCard
        id="2"
        drinkName="Custom Recovery Mix"
        price={6.50}
        status="pending"
        timestamp="Just now"
        onReorder={(id) => console.log(`Reordering ${id}`)}
      />
    </div>
  );
}
