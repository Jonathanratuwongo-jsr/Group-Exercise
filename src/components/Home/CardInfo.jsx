import Evolution from "./Evolution";
import TypeEffect from "./TypeEffect";
import Logo from "./Logo";

export default function CardInfo({ text }) {
  return (
    <div className="p-6 rounded-3xl bg-gradient-to-br from-gray-800/60 to-black/40 backdrop-blur-2xl border border-white/10 shadow-xl space-y-4">
      <h3 className="text-xl font-semibold">{text}</h3>

      <Evolution text="Laptop" />
      <TypeEffect text="Smartphone" />
    </div>
  );
}
