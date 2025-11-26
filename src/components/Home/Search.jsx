export default function Search({ text }) {
  return (
    <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg border border-white/20">
      <input
        type="text"
        placeholder={text}
        className="w-full p-3 rounded-xl bg-black/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
      />
    </div>
  );
}
