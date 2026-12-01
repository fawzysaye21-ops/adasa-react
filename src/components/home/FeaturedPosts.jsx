import { Link } from "react-router-dom";
import { LuStar, LuClock, LuArrowLeft, LuChevronLeft } from "react-icons/lu";
import { posts } from "../../data/posts";
import { formatDate } from "../../utils";
import SectionHeader from "../SectionHeader";
import Button from "../Button";
import Author from "../Author";

export default function FeaturedPosts() {
  const featured = posts.filter((p) => p.featured);

  return (
    <section className="py-20">
      <div className="wrapper">
        <SectionHeader
          tag="مميز"
          title="مقالات مختارة"
          text="محتوى منتقى لبدء رحلة تعلمك"
          action={<Button to="/blog" square>عرض الكل <LuChevronLeft /></Button>}
        />

        <div className="grid gap-10">
          {featured.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group grid overflow-hidden rounded-[28px] border border-brand-line bg-card md:grid-cols-2"
            >
              {/* الصورة (يمين) */}
              <div className="relative h-64 md:h-auto">
                <img src={post.image} alt={post.title} className="size-full object-cover" />
                <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-linear-to-r from-[#ff7a00] to-[#ffb020] px-4 text-sm font-bold">
                  <LuStar /> مميز
                </span>
              </div>
              {/* الكلام (شمال) */}
              <div className="flex flex-col gap-4 p-8 md:p-12">
                <div className="flex items-center gap-4 text-sm text-muted">
                  <span className="rounded-full border border-brand-line bg-brand-dark px-4 font-bold text-brand">{post.category}</span>
                  <span className="flex items-center gap-1"><LuClock /> {post.readTime}</span>
                </div>
                <h3 className="text-3xl font-extrabold transition group-hover:text-brand md:text-4xl">{post.title}</h3>
                <p className="text-lg text-muted">{post.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <div>
                    <Author author={post.author} size="size-16" />
                    <small className="text-xs text-[#6f6f6a]">{formatDate(post.date)}</small>
                  </div>
                  <span className="flex items-center gap-2 font-bold text-brand"><LuArrowLeft /> اقرأ المقال</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
