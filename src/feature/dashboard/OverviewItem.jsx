import StatusLabel from "../../ui/StatusLabel";

function OverviewItem({ item }) {
  return (
    <li>
      <article className="bg-surface hover:bg-surface-hover cursor-pointer overflow-hidden rounded-md px-7 py-5 transition-[background]">
        <h3 className="sr-only">{item.platform}</h3>

        <dl className="flex justify-between">
          <div className="flex flex-col gap-6">
            <dt className="text-foreground-muted font-bold">{item.label}</dt>
            <dd className="text-3xl font-bold">{item.amount}</dd>
          </div>

          <div>
            <dt className="sr-only">Today status</dt>
            <dd className="flex h-full flex-col items-end justify-between">
              <img src={item.icon} alt="" aria-hidden="true" />
              <StatusLabel
                isIncreased={item.changeRate > 0}
              >{`${Math.abs(item.changeRate)}%`}</StatusLabel>
            </dd>
          </div>
        </dl>
      </article>
    </li>
  );
}

export default OverviewItem;
