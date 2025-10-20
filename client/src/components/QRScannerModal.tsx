import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScanLine, X } from "lucide-react";
import { useLocation } from "wouter";

interface QRScannerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function QRScannerModal({
  open,
  onOpenChange,
}: QRScannerModalProps) {
  const [scanning, setScanning] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (open) {
      setScanning(true);
      // Simulate QR code detection after 2 seconds
      const timer = setTimeout(() => {
        setScanning(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const handleMachineSelect = (machineId: string) => {
    console.log(`Selected machine: ${machineId}`);
    onOpenChange(false);
    setLocation("/");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="modal-qr-scanner">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">
            {scanning ? "Scanning QR Code" : "Machine Detected"}
          </DialogTitle>
          <DialogDescription>
            {scanning
              ? "Point your camera at the vending machine QR code"
              : "Select your vending machine"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {scanning ? (
            <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-primary/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3/4 h-3/4 border-2 border-primary rounded-lg relative">
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                    <div className="h-0.5 bg-primary animate-pulse shadow-lg shadow-primary/50" />
                  </div>
                  <ScanLine className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-primary animate-pulse" />
                </div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <div className="inline-block bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                  Scanning...
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <Card
                className="p-4 hover-elevate cursor-pointer active-elevate-2"
                onClick={() => handleMachineSelect("gym-floor-1")}
                data-testid="card-machine-gym-floor-1"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center text-2xl">
                    🏋️
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">Gym - Floor 1</h3>
                    <p className="text-sm text-muted-foreground">
                      Main entrance area
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-4 hover-elevate cursor-pointer active-elevate-2"
                onClick={() => handleMachineSelect("gym-floor-2")}
                data-testid="card-machine-gym-floor-2"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center text-2xl">
                    🏃
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">Gym - Floor 2</h3>
                    <p className="text-sm text-muted-foreground">
                      Cardio area
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-4 hover-elevate cursor-pointer active-elevate-2"
                onClick={() => handleMachineSelect("office-lobby")}
                data-testid="card-machine-office-lobby"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center text-2xl">
                    🏢
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">Office - Lobby</h3>
                    <p className="text-sm text-muted-foreground">
                      Building A entrance
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          <Button
            variant="outline"
            className="w-full"
            onClick={() => onOpenChange(false)}
            data-testid="button-cancel-scan"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
