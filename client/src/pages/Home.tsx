import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, QrCode } from "lucide-react";
import DrinkCard from "@/components/DrinkCard";
import RecommendationCard from "@/components/RecommendationCard";
import PaymentModal from "@/components/PaymentModal";
import QRScannerModal from "@/components/QRScannerModal";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";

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
  const [selectedDrink, setSelectedDrink] = useState<typeof mockDrinks[0] | null>(null);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [machineConnected, setMachineConnected] = useState(false);
  const { toast } = useToast();

  const handleOpenScanner = () => {
    setShowQRScanner(true);
  };

  const handleScanComplete = () => {
    setMachineConnected(true);
    setShowQRScanner(false);
    toast({
      title: "Machine Connected!",
      description: "You can now browse and order drinks.",
    });
  };

  const handleSelectDrink = (id: string) => {
    if (!machineConnected) {
      toast({
        title: "Scan Required",
        description: "Please scan the vending machine QR code first.",
        variant: "destructive",
      });
      setShowQRScanner(true);
      return;
    }
    const drink = mockDrinks.find(d => d.id === id);
    if (drink) {
      setSelectedDrink(drink);
    }
  };

  const handleSelectRecommendation = () => {
    if (!machineConnected) {
      toast({
        title: "Scan Required",
        description: "Please scan the vending machine QR code first.",
        variant: "destructive",
      });
      setShowQRScanner(true);
      return;
    }
    const drink = mockDrinks.find(d => d.name === "Recovery Pro");
    if (drink) {
      setSelectedDrink(drink);
    }
  };

  const handlePayment = () => {
    toast({
      title: "Payment Successful!",
      description: `Your ${selectedDrink?.name} is being prepared. Check the vending machine.`,
    });
    console.log("Payment processed for", selectedDrink?.name);
    setSelectedDrink(null);
    setMachineConnected(false);
  };

  return (
    <div className="pb-20">
      {!machineConnected && (
        <div className="max-w-7xl mx-auto p-4 pt-6">
          <Card 
            className="p-8 bg-gradient-to-br from-primary/10 to-chart-2/10 border-2 border-primary/20 cursor-pointer hover-elevate active-elevate-2"
            onClick={handleOpenScanner}
            data-testid="button-scan-machine"
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
                <QrCode className="w-14 h-14 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-2xl mb-2">
                  Scan to Start
                </h2>
                <p className="text-muted-foreground">
                  Scan the QR code on your vending machine to begin ordering
                </p>
              </div>
              <Button size="lg" variant="outline" className="mt-2">
                Open Scanner
              </Button>
            </div>
          </Card>
        </div>
      )}

      {machineConnected && (
        <>
          <div className="sticky top-16 z-30 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="p-4 max-w-7xl mx-auto">
              <div className="flex gap-2 items-center mb-2">
                <div className="flex-1 relative">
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
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setMachineConnected(false)}
                className="text-xs text-muted-foreground"
                data-testid="button-disconnect"
              >
                Disconnect from machine
              </Button>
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
                  onSelect={handleSelectRecommendation}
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
                      onSelect={handleSelectDrink}
                    />
                  ))}
              </div>
            </section>
          </div>
        </>
      )}

      <QRScannerModal
        open={showQRScanner}
        onOpenChange={setShowQRScanner}
        onScanComplete={handleScanComplete}
      />

      {selectedDrink && (
        <PaymentModal
          open={!!selectedDrink}
          onOpenChange={(open) => !open && setSelectedDrink(null)}
          drinkName={selectedDrink.name}
          price={selectedDrink.price}
          image={selectedDrink.image}
          onPay={handlePayment}
        />
      )}
    </div>
  );
}
