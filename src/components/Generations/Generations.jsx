import Gen1 from "./Gen1";
import Gen2 from "./Gen2";
import Gen3 from "./Gen3";
import Gen4 from "./Gen4";

export default function Generations({ text }) {
  return (
    <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-xl border border-white/20 shadow-2xl space-y-3">
      <h4 className="text-xl font-semibold">{text}</h4>
      <Gen1 text="Headset / Earphone" />
      <Gen2 text="LED TV / Smart TV" />
      <Gen3 text="Keyboard & Mouse" />
      <Gen4 text="Power Bank" />
    </div>
  );
}
