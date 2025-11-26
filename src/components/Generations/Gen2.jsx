export default function Gen2({ text }) {
  return (
    <div className="p-3 rounded-xl bg-black/30 border border-blue-400/40 shadow-md hover:scale-[1.02] hover:bg-blue-400/20 transition">
      {text}
    </div>
  );
}
