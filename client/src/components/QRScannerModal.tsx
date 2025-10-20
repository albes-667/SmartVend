import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QrCode, CheckCircle2, Camera } from "lucide-react";
import { useState } from "react";

interface QRScannerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onScanComplete: () => void;
}

export default function QRScannerModal({
  open,
  onOpenChange,
  onScanComplete,
}: QRScannerModalProps) {
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);

  const handleStartScan = () => {
    setScanning(true);
    // Simulate scanning after 2 seconds
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
      setTimeout(() => {
        onScanComplete();
        setScanned(false);
      }, 1000);
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="modal-qr-scanner">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">
            Scan Vending Machine
          </DialogTitle>
          <DialogDescription>
            Point your camera at the QR code on the vending machine
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {!scanning && !scanned && (
            <>
              <Card className="p-8 bg-gradient-to-br from-muted to-accent">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-48 h-48 rounded-lg border-4 border-dashed border-primary/50 flex items-center justify-center bg-background/50">
                    <QrCode className="w-32 h-32 text-muted-foreground" />
                  </div>
                  <p className="text-center text-sm text-muted-foreground">
                    Position the QR code within the frame
                  </p>
                </div>
              </Card>

              <Button
                size="lg"
                className="w-full"
                onClick={handleStartScan}
                data-testid="button-start-scan"
              >
                <Camera className="w-5 h-5 mr-2" />
                Start Camera
              </Button>
            </>
          )}

          {scanning && (
            <Card className="p-8 bg-gradient-to-br from-primary/20 to-chart-2/20">
              <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-48 rounded-lg border-4 border-primary flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                  <Camera className="w-32 h-32 text-primary" />
                </div>
                <p className="text-center font-medium text-primary">
                  Scanning...
                </p>
              </div>
            </Card>
          )}

          {scanned && (
            <Card className="p-8 bg-gradient-to-br from-chart-3/20 to-chart-3/10">
              <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-48 rounded-lg bg-chart-3/20 flex items-center justify-center">
                  <CheckCircle2 className="w-32 h-32 text-chart-3" />
                </div>
                <p className="text-center font-medium text-chart-3">
                  Machine Connected!
                </p>
              </div>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
