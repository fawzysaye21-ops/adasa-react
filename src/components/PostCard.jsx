import { Link } from "react-router-dom";
import { LuClock, LuChevronLeft } from "react-icons/lu";
import Author from "./Author";
import { formatDate } from "../utils";

export default function PostCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-card transition hover:border-brand/60"
    >
      <div className="relative">
        <img src={post.image} alt={post.title} className="h-64 w-full object-cover" />
        <span className="absolute left-5 top-5 rounded-full bg-black/80 px-4 text-sm font-bold">{post.category}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-7">
        <p className="flex items-center gap-2 text-sm text-muted">
          <LuClock /> {post.readTime} • {formatDate(post.date)}
        </p>
        <h3 className="text-2xl font-bold transition group-hover:text-brand">{post.title}</h3>
        <p className="text-muted">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
          <Author author={post.author} />
          <span className="grid size-10 place-items-center rounded-full border border-brand/40 bg-brand-dark text-brand transition group-hover:bg-brand group-hover:text-white">
            <LuChevronLeft />
          </span>
        </div>
      </div>
    </Link>
  );
}
