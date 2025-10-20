import TopBar from "../TopBar";
import { ThemeProvider } from "../ThemeProvider";

export default function TopBarExample() {
  return (
    <ThemeProvider>
      <TopBar cartCount={3} onCartClick={() => console.log("Cart clicked")} />
    </ThemeProvider>
  );
}
