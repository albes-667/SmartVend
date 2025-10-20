import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QrCode, Apple } from "lucide-react";
import { Card } from "@/components/ui/card";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  drinkName: string;
  price: number;
  image: string;
  onPay?: () => void;
}

export default function PaymentModal({
  open,
  onOpenChange,
  drinkName,
  price,
  image,
  onPay,
}: PaymentModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="modal-payment">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">Ready to Order</DialogTitle>
          <DialogDescription>
            Scan the QR code on the vending machine and complete payment
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <Card className="p-4 bg-gradient-to-br from-muted to-accent">
            <div className="flex items-center gap-4">
              <div className="text-5xl">{image}</div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">{drinkName}</h3>
                <div className="text-2xl font-mono font-bold text-primary">
                  ${price.toFixed(2)}
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-3 text-center">Step 1: Scan QR Code</h4>
              <div className="bg-white p-6 rounded-lg flex items-center justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-foreground to-foreground/80 rounded-lg flex items-center justify-center">
                  <QrCode className="w-40 h-40 text-background" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center mt-2">
                Point your phone at the vending machine QR code
              </p>
            </div>

            <div>
              <h4 className="font-medium mb-3 text-center">Step 2: Complete Payment</h4>
              <Button
                size="lg"
                className="w-full bg-black hover:bg-black/90 text-white"
                onClick={onPay}
                data-testid="button-apple-pay"
              >
                <Apple className="w-5 h-5 mr-2 fill-white" />
                Pay with Apple Pay
              </Button>
            </div>
          </div>

          <div className="text-xs text-center text-muted-foreground">
            Your drink will be dispensed after successful payment
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
