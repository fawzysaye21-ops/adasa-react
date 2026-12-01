import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LuNewspaper, LuSearch, LuLayoutGrid, LuList, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { posts } from "../data/posts";
import { categories } from "../data/categories";
import Tag from "../components/Tag";
import PostCard from "../components/PostCard";
import PostRow from "../components/PostRow";

const PER_PAGE = 6;

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const search = params.get("q") || "";
  const category = params.get("category") || "all";

  const [view, setView] = useState("grid"); // "grid" أو "list"
  const [page, setPage] = useState(1);
  const listRef = useRef(null);

  function updateParam(key, value) {
    const next = new URLSearchParams(params);
    if (value && value !== "all") next.set(key, value);
    else next.delete(key);
    setParams(next);
    setPage(1);
  }

  const filtered = posts.filter((p) => {
    const matchCategory = category === "all" || p.category === category;
    const matchSearch = !search || (p.title + p.excerpt + p.author.name).includes(search);
    return matchCategory && matchSearch;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pagePosts = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  function goToPage(n) {
    setPage(n);
    listRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  const pageBtn = "grid size-14 place-items-center rounded-2xl border border-line bg-[#141414] font-bold disabled:text-[#555]";

  return (
    <>
      <section className="bg-grid px-4 pb-24 pt-24 text-center">
        <Tag><LuNewspaper /> مدونتنا</Tag>
        <h1 className="mt-4 text-5xl font-extrabold md:text-7xl">
          استكشف <span className="text-amber">مقالاتنا</span>
        </h1>
        <p className="mt-5 text-xl text-muted">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
      </section>

      <div className="sticky top-20 z-30 border-y border-[#1c1c1c] bg-[#0c0c0c]">
        <div className="wrapper flex flex-wrap items-center gap-4 py-4 lg:gap-8">
          <label className="flex h-14 w-full items-center gap-3 rounded-2xl border border-line bg-[#151515] px-5 text-xl text-muted lg:w-96">
            <LuSearch />
            <input
              value={search}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder="ابحث في المقالات..."
              className="flex-1 bg-transparent text-base text-white outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {["all", ...categories.map((c) => c.name)].map((name) => (
              <button
                key={name}
                onClick={() => updateParam("category", name)}
                className={`h-12 rounded-xl border px-5 font-medium ${
                  category === name ? "border-transparent bg-brand-gradient font-bold" : "border-line bg-[#151515] hover:border-brand/50"
                }`}
              >
                {name === "all" ? "جميع المقالات" : name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrapper">
        <div ref={listRef} className="my-8 flex scroll-mt-48 items-center justify-between text-muted">
          <span>عرض <b className="text-white">{filtered.length}</b> مقالات</span>
          <div className="flex gap-1 rounded-2xl border border-line bg-[#141414] p-1">
            <button onClick={() => setView("grid")} aria-label="عرض شبكي"
              className={`grid h-11 w-12 place-items-center rounded-xl text-xl ${view === "grid" ? "bg-brand-gradient text-white" : ""}`}><LuLayoutGrid /></button>
            <button onClick={() => setView("list")} aria-label="عرض قائمة"
              className={`grid h-11 w-12 place-items-center rounded-xl text-xl ${view === "list" ? "bg-brand-gradient text-white" : ""}`}><LuList /></button>
          </div>
        </div>

        {pagePosts.length === 0 ? (
          <p className="py-20 text-center text-muted">لا توجد مقالات مطابقة لبحثك.</p>
        ) : view === "grid" ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {pagePosts.map((post) => <PostCard key={post.id} post={post} />)}
          </div>
        ) : (
          <div className="grid gap-8">
            {pagePosts.map((post) => <PostRow key={post.id} post={post} />)}
          </div>
        )}

        <nav className="my-16 flex justify-center gap-2" aria-label="ترقيم الصفحات">
          <button className={pageBtn} disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)} aria-label="السابق"><LuChevronRight /></button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => goToPage(n)} className={`${pageBtn} ${n === currentPage ? "border-transparent bg-brand-gradient" : ""}`}>{n}</button>
          ))}
          <button className={pageBtn} disabled={currentPage === totalPages} onClick={() => goToPage(currentPage + 1)} aria-label="التالي"><LuChevronLeft /></button>
        </nav>
      </div>
    </>
  );
}
