import { CartProvider } from "./context/CartContext";
import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import "./styles/global.css";

export default function App() {
  return (
    <CartProvider>
      <Header />
      <Home />
    </CartProvider>
  );
}
