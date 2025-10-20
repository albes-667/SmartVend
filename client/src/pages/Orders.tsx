import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OrderCard from "@/components/OrderCard";
import PaymentModal from "@/components/PaymentModal";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const mockOrders = [
  {
    id: "1",
    drinkName: "Energy Blast",
    price: 4.99,
    status: "ready" as const,
    timestamp: "2 min ago",
    image: "⚡",
  },
  {
    id: "2",
    drinkName: "Custom Recovery Mix",
    price: 6.50,
    status: "pending" as const,
    timestamp: "Just now",
    image: "💪",
  },
  {
    id: "3",
    drinkName: "Protein Shake",
    price: 6.49,
    status: "completed" as const,
    timestamp: "1 hour ago",
    image: "🥤",
  },
  {
    id: "4",
    drinkName: "Hydration Plus",
    price: 3.99,
    status: "completed" as const,
    timestamp: "Yesterday",
    image: "💧",
  },
];

export default function Orders() {
  const [orders] = useState(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<typeof mockOrders[0] | null>(null);
  const { toast } = useToast();

  const handleReorder = (id: string) => {
    const order = orders.find(o => o.id === id);
    if (order) {
      setSelectedOrder(order);
    }
  };

  const handlePayment = () => {
    toast({
      title: "Payment Successful!",
      description: `Your ${selectedOrder?.drinkName} is being prepared. Check the vending machine.`,
    });
    console.log("Reordered", selectedOrder?.drinkName);
    setSelectedOrder(null);
  };

  const activeOrders = orders.filter(o => o.status !== "completed");
  const completedOrders = orders.filter(o => o.status === "completed");

  return (
    <div className="pb-20">
      <div className="max-w-3xl mx-auto p-4">
        <h1 className="font-heading font-bold text-3xl mb-2">
          Your Orders
        </h1>
        <p className="text-muted-foreground mb-6">
          Track your orders and reorder your favorites
        </p>

        <Tabs defaultValue="active" className="w-full">
          <TabsList className="w-full grid grid-cols-2 mb-6">
            <TabsTrigger value="active" data-testid="tab-active">
              Active ({activeOrders.length})
            </TabsTrigger>
            <TabsTrigger value="history" data-testid="tab-history">
              History ({completedOrders.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-3">
            {activeOrders.length > 0 ? (
              activeOrders.map(order => (
                <OrderCard
                  key={order.id}
                  {...order}
                  onReorder={handleReorder}
                />
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No active orders
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-3">
            {completedOrders.length > 0 ? (
              completedOrders.map(order => (
                <OrderCard
                  key={order.id}
                  {...order}
                  onReorder={handleReorder}
                />
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No order history
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {selectedOrder && (
        <PaymentModal
          open={!!selectedOrder}
          onOpenChange={(open) => !open && setSelectedOrder(null)}
          drinkName={selectedOrder.drinkName}
          price={selectedOrder.price}
          image={selectedOrder.image}
          onPay={handlePayment}
        />
      )}
    </div>
  );
}
