export default function Gen1({ text }) {
  return (
    <div className="p-3 rounded-xl bg-black/30 border border-purple-400/40 shadow-md hover:scale-[1.02] hover:bg-purple-400/20 transition">
      {text}
    </div>
  );
}
