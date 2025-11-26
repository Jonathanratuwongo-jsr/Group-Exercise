import Logo from "./Logo";

export default function Header({ text }) {
  return (
    <div className="w-full px-10 py-6 bg-white/10 backdrop-blur-lg shadow-xl flex justify-between items-center border-b border-white/20">
      <Logo text ="JSR" />
      <h1 className="text-2xl font-bold tracking-wide">{text}</h1>
    </div>
  );
}
