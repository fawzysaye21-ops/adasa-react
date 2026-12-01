import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LuAperture, LuSearch } from "react-icons/lu";
import { site } from "../data/site";
import Button from "./Button";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    const text = new FormData(e.target).get("q");
    navigate(`/blog?q=${encodeURIComponent(text)}`);
    setSearchOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#151515]">
      <div className="mx-auto flex h-20 max-w-[1520px] items-center justify-between px-4 sm:px-6">
        {/* اللوجو (يمين) */}
        <Link to="/" className="flex flex-1 items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full border-2 border-amber text-amber">
            <LuAperture size={26} />
          </span>
          <span className="leading-tight">
            <b className="block text-2xl">{site.name}</b>
            <small className="hidden text-xs text-brand sm:block">{site.tagline}</small>
          </span>
        </Link>

        <nav className="flex gap-1 rounded-full border border-line bg-panel p-1.5">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm sm:px-6 sm:text-base ${
                  isActive ? "bg-brand-gradient text-white" : "text-muted hover:text-white"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden flex-1 items-center justify-end gap-3 md:flex">
          {searchOpen && (
            <form onSubmit={handleSearch}>
              <input
                name="q"
                autoFocus
                placeholder="ابحث في المقالات"
                className="w-56 rounded-full border border-[#333] bg-[#0e0e0e] px-5 py-2 outline-none focus:border-brand"
              />
            </form>
          )}
          <button onClick={() => setSearchOpen(!searchOpen)} aria-label="بحث" className="p-2 text-muted hover:text-white">
            <LuSearch size={24} />
          </button>
          <Button to="/blog">ابدأ القراءة</Button>
        </div>
        <div className="flex-1 md:hidden" />
      </div>
    </header>
  );
}
