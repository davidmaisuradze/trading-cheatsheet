import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <header className="px-4 pt-7 pb-2.5 max-w-[1280px] mx-auto">
        <h1 className="m-0 mb-2 text-[28px] tracking-wide">CVD + Price Cheat Sheet</h1>
        <p className="text-muted m-0 mb-3.5 max-w-[980px]">
          Use this as a quick decision aid (location + confirmation matter)
        </p>
        <nav className="flex gap-1 mb-4 border-b border-white/10 pb-0">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-semibold text-[15px] py-2.5 px-4 cursor-pointer border-b-2 -mb-px transition-all no-underline rounded-t-lg ${
                isActive
                  ? 'text-info border-b-info bg-white/5'
                  : 'text-muted border-transparent hover:text-[var(--text)] hover:bg-white/5'
              }`
            }
          >
            Cheatsheet
          </NavLink>
          <NavLink
            to="/patterns"
            className={({ isActive }) =>
              `font-semibold text-[15px] py-2.5 px-4 cursor-pointer border-b-2 -mb-px transition-all no-underline rounded-t-lg ${
                isActive
                  ? 'text-info border-b-info bg-white/5'
                  : 'text-muted border-transparent hover:text-[var(--text)] hover:bg-white/5'
              }`
            }
          >
            Visual Patterns
          </NavLink>
        </nav>
      </header>
      <Outlet />
    </>
  );
}
