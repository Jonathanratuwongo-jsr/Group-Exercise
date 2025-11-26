export default function Footer({ text }) {
  return (
    <div className="mt-12 py-6 text-center bg-white/5 backdrop-blur-lg border-t border-white/10">
      <p className="text-gray-300 tracking-wide">{text}</p>
    </div>
  );
}
