import { Link } from "react-router-dom";
import { LuClock, LuCalendar, LuArrowLeft } from "react-icons/lu";
import Author from "./Author";
import { formatDate } from "../utils";

export default function PostRow({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-3xl border border-line bg-card transition hover:border-brand/60 md:grid-cols-[360px_1fr]"
    >
      <img src={post.image} alt={post.title} className="h-56 w-full object-cover md:h-full" />
      <div className="flex flex-col gap-3 p-7">
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
          <span className="rounded-full border border-brand-line bg-brand-dark px-4 font-bold text-brand">{post.category}</span>
          <span className="flex items-center gap-1"><LuClock /> {post.readTime}</span>
          <span className="flex items-center gap-1"><LuCalendar /> {formatDate(post.date)}</span>
        </div>
        <h3 className="text-3xl font-bold transition group-hover:text-brand">{post.title}</h3>
        <p className="text-lg text-muted">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <Author author={post.author} />
          <span className="flex items-center gap-2 font-bold text-brand"><LuArrowLeft /> اقرأ المقال</span>
        </div>
      </div>
    </Link>
  );
}
