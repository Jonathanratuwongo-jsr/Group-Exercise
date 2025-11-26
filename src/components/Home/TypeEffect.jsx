export default function TypeEffect({ text }) {
  return (
    <div className="p-3 rounded-xl bg-white/10 backdrop-blur-lg shadow border border-white/10 hover:bg-white/20 transition">
      {text}
    </div>
  );
}
