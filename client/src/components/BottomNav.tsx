import { Home, Beaker, ShoppingBag, Activity, User, QrCode } from "lucide-react";
import { useLocation, Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import QRScannerModal from "./QRScannerModal";

export default function BottomNav() {
  const [location] = useLocation();
  const [scannerOpen, setScannerOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Beaker, label: "Builder", path: "/builder" },
    { icon: QrCode, label: "Scan", path: null, isCenter: true },
    { icon: Activity, label: "Health", path: "/health" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-card-border pb-safe">
        <div className="flex items-center justify-around px-2 py-2 max-w-2xl mx-auto relative">
          {navItems.map(({ icon: Icon, label, path, isCenter }, index) => {
            if (isCenter) {
              return (
                <div key={label} className="flex flex-col items-center gap-1 px-4">
                  <Button
                    size="icon"
                    onClick={() => setScannerOpen(true)}
                    data-testid="button-scan-qr"
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-chart-2 hover:from-primary/90 hover:to-chart-2/90 shadow-lg -mt-8"
                  >
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </Button>
                  <span className="text-xs font-medium text-muted-foreground">
                    {label}
                  </span>
                </div>
              );
            }

            const isActive = location === path;
            return (
              <Link key={path} href={path!}>
                <button
                  data-testid={`nav-${label.toLowerCase()}`}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors min-w-[60px] ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover-elevate"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "fill-primary/20" : ""}`} />
                  <span className="text-xs font-medium">{label}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </nav>

      <QRScannerModal open={scannerOpen} onOpenChange={setScannerOpen} />
    </>
  );
}
