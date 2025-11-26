export default function Gen3({ text }) {
  return (
    <div className="p-3 rounded-xl bg-black/30 border border-green-400/40 shadow-md hover:scale-[1.02] hover:bg-green-400/20 transition">
      {text}
    </div>
  );
}
