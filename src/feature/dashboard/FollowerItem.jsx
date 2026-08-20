import StatusLabel from "../../ui/StatusLabel";

function FollowerItem({ follower }) {
  const cardBorder = {
    Facebook: "after:bg-brand-facebook",
    Twitter: "after:bg-brand-twitter",
    Instagram: "after:bg-brand-instagram",
    Youtube: "after:bg-brand-youtube",
  };

  return (
    <li>
      <article
        className={`${cardBorder[follower.platform]} bg-surface hover:bg-surface-hover relative cursor-pointer overflow-hidden rounded-md p-6 transition-[background] after:absolute after:top-0 after:left-0 after:h-1 after:w-full`}
      >
        <h3 className="sr-only">{follower.platform}</h3>

        <dl className="flex flex-col items-center gap-6">
          <div className="pt-2">
            <dt className="sr-only">Username</dt>
            <dd className="text-foreground-muted flex items-center gap-2 text-xs font-bold">
              <img src={follower.icon} alt="" aria-hidden="true" />
              {follower.username}
            </dd>
          </div>

          <div className="flex flex-col items-center gap-2">
            <dt className="text-foreground-muted order-1 text-xs tracking-[6px] uppercase">
              {follower.metric}
            </dt>
            <dd className="text-6xl font-bold">{follower.followers}</dd>
          </div>

          <div>
            <dt className="sr-only">Today status</dt>
            <dd>
              <StatusLabel isIncreased={follower.change > 0}>
                {`${Math.abs(follower.change)} Today`}
              </StatusLabel>
            </dd>
          </div>
        </dl>
      </article>
    </li>
  );
}

export default FollowerItem;
