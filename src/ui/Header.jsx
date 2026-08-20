import useTheme from "../hooks/useTheme";

function Header() {
  const { theme, handleChangeTheme } = useTheme();
  return (
    <header className="divide-surface divide-y-2 sm:flex sm:items-center sm:justify-between sm:gap-5 sm:divide-none">
      <div className="pb-5 sm:pb-0">
        <h1 className="text-2xl font-bold md:text-3xl">
          Social Media Dashboard
        </h1>
        <p className="text-foreground-muted font-bold">
          Total Followers: 23,004
        </p>
      </div>

      <label className="group flex cursor-pointer items-center justify-between gap-3 pt-4 sm:pt-0">
        <span className="text-foreground-muted group-hover:text-foreground font-bold transition-[color] duration-250">
          Dark Mode
        </span>
        <input
          className="checkbox sr-only"
          type="checkbox"
          role="switch"
          checked={theme === "dark"}
          onChange={handleChangeTheme}
        />
        <span className="toggle-btn" aria-hidden="true"></span>
      </label>
    </header>
  );
}

export default Header;
