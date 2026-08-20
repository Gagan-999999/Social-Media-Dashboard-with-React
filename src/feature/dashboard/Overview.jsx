import OverviewItem from "./OverviewItem";
import data from "../../data/data.json";

function Overview() {
  return (
    <section>
      <h2 className="text-2xl font-bold">Overview - Today</h2>

      <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 py-6 md:gap-8">
        {data.overview.map((item) => (
          <OverviewItem key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}

export default Overview;
