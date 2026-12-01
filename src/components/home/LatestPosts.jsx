import { LuArrowLeft } from "react-icons/lu";
import { Link } from "react-router-dom";
import { posts } from "../../data/posts";
import SectionHeader from "../SectionHeader";
import PostCard from "../PostCard";

export default function LatestPosts() {
  // أحدث 3 مقالات غير المميزة (المقالات في الداتا مترتبة من الأحدث للأقدم)
  const latest = posts.filter((p) => !p.featured).slice(0, 3);

  return (
    <section className="py-20">
      <div className="wrapper">
        <SectionHeader
          tag="الأحدث"
          title="أحدث المقالات"
          text="محتوى جديد طازج من المطبعة"
          action={<Link to="/blog" className="flex items-center gap-2 font-bold text-brand"><LuArrowLeft /> عرض جميع المقالات</Link>}
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      </div>
    </section>
  );
}
