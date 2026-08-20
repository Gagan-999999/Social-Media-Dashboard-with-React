function StatusLabel({ isIncreased, children }) {
  return (
    <div
      className={`${isIncreased ? "text-positive" : "text-negative"} flex items-center gap-2 text-xs font-bold`}
    >
      <img
        src={`/images/icon-${isIncreased ? "up" : "down"}.svg`}
        alt=""
        aria-hidden="true"
      />
      <span className="sr-only">
        {isIncreased ? "Increased by" : "Decreased by"}
      </span>
      {children}
    </div>
  );
}

export default StatusLabel;
