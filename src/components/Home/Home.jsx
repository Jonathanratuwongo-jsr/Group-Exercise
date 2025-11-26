import Search from "./Search";
import CardInfo from "./CardInfo";
import Generations from "../Generations/Generations";

export default function Home({ text }) {
  return (
    <div className="p-10 space-y-8">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
        {text}
      </h2>

      <Search text="Search Something..." />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CardInfo text="Premium Item Information" />
        <Generations text="General Product Information" />
      </div>
    </div>
  );
}
