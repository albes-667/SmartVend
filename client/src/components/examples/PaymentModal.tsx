import PaymentModal from "../PaymentModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function PaymentModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Payment Modal</Button>
      <PaymentModal
        open={open}
        onOpenChange={setOpen}
        drinkName="Energy Blast"
        price={4.99}
        image="⚡"
        onPay={() => {
          console.log("Payment processed");
          setOpen(false);
        }}
      />
    </div>
  );
}
