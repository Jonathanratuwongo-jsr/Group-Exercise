import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <div className="min-h-screen backdrop-blur-xl bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white">
      <Header text="Jonathan SR" />
      <Home text="Welcome to the Electronics Store JSR" />
      <Footer text="© 2025 JSR Website" />
    </div>
  );
}
