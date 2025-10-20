import QRScannerModal from "../QRScannerModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function QRScannerModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open QR Scanner</Button>
      <QRScannerModal
        open={open}
        onOpenChange={setOpen}
        onScanComplete={() => {
          console.log("Scan complete");
          setOpen(false);
        }}
      />
    </div>
  );
}
