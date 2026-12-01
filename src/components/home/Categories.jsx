import { Link } from "react-router-dom";
import { posts } from "../../data/posts";
import { categories } from "../../data/categories";
import SectionHeader from "../SectionHeader";

export default function Categories() {
  return (
    <section className="bg-panel py-20">
      <div className="wrapper">
        <SectionHeader center tag="التصنيفات" title="استكشف حسب الموضوع" text="اعثر على محتوى مصمم حسب اهتماماتك" />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-8">
          {categories.map(({ name, icon: Icon }) => {
            const count = posts.filter((p) => p.category === name).length; // بنحسب العدد من المقالات
            return (
              <Link
                key={name}
                to={`/blog?category=${encodeURIComponent(name)}`}
                className="flex min-h-48 flex-col justify-between rounded-3xl border border-line bg-card p-7 transition hover:-translate-y-1 hover:border-brand"
              >
                <span className="grid size-14 place-items-center rounded-2xl border border-brand-line bg-brand-dark text-brand">
                  <Icon size={26} />
                </span>
                <span>
                  <b className="block text-2xl">{name}</b>
                  <small className="text-base text-[#7a7a75]">{count} مقالة</small>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
