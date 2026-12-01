import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LuHouse, LuChevronLeft, LuCalendar, LuClock, LuCamera, LuTag, LuShare2, LuLink, LuCheck, LuList, LuMail, LuImages, LuArrowLeft } from "react-icons/lu";
import { FaXTwitter, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { posts } from "../data/posts";
import { formatDate } from "../utils";
import Button from "../components/Button";

function parseContent(content = "") {
  const intro = [];
  const sections = [];
  content.split("\n\n").forEach((block) => {
    if (block.startsWith("## ")) sections.push({ title: block.slice(3), paragraphs: [] });
    else if (sections.length) sections[sections.length - 1].paragraphs.push(block);
    else intro.push(block);
  });
  return { intro, sections };
}

const box = "rounded-3xl border border-line bg-[#131313] p-8";
const iconBox = "grid size-12 shrink-0 place-items-center rounded-2xl border border-brand-line bg-brand-dark text-xl text-brand";

export default function Post() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!post) {
    return (
      <div className="wrapper py-32 text-center">
        <h1 className="text-4xl font-bold">المقال غير موجود</h1>
        <Link to="/blog" className="mt-6 inline-block font-bold text-brand">العودة للمدونة</Link>
      </div>
    );
  }

  const { intro, sections } = parseContent(post.content);
  const related = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (b.category === post.category) - (a.category === post.category))
    .slice(0, 3);

  const url = window.location.href;
  const share = encodeURIComponent(url);
  const shareText = encodeURIComponent(post.title);

  function copyLink() {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  return (
    <>
      <section className="relative bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }}>
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/60 to-ink" />
        <div className="wrapper relative pb-28 pt-10">
          <nav className="inline-flex items-center gap-2 rounded-full border border-[#2c2c2c] bg-black/60 px-5 py-1.5 text-sm backdrop-blur">
            <Link to="/"><LuHouse /></Link><LuChevronLeft className="text-muted" />
            <Link to="/blog" className="hover:text-brand">المدونة</Link><LuChevronLeft className="text-muted" />
            <span className="text-brand">{post.category}</span>
          </nav>

          <div className="mt-20 flex flex-wrap items-center gap-5 text-[#cfcfca]">
            <span className="rounded-full bg-brand-gradient px-6 font-bold text-white">{post.category}</span>
            <span className="flex items-center gap-2"><LuCalendar /> {formatDate(post.date)}</span>
            <span className="flex items-center gap-2"><LuClock /> {post.readTime}</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">{post.title}</h1>

          <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-[#2c2c2c] bg-black/60 p-4 backdrop-blur">
            <img src={post.author.avatar} alt={post.author.name} className="size-16 rounded-full border-[3px] border-[#8a4a1a] object-cover" />
            <div><b className="block text-lg">{post.author.name}</b><small className="text-muted">{post.author.role}</small></div>
          </div>
        </div>
      </section>

      <div className="wrapper grid items-start gap-12 py-12 lg:grid-cols-[1fr_375px]">
        <article>
          <blockquote className="mb-10 rounded-[20px] border border-[#3a2410] bg-[#1a120b] p-8 text-xl italic leading-loose text-[#e8e0d8]">
            “{post.excerpt}”
          </blockquote>

          {intro.map((text, i) => <p key={i} className="mb-5 text-lg leading-loose text-[#d2d2ce]">{text}</p>)}

          {sections.map((section, i) => (
            <section key={i} id={`section-${i}`} className="scroll-mt-28 pt-6">
              <h2 className="mb-4 flex items-center gap-5 text-3xl font-extrabold">
                <span className={iconBox}><LuCamera /></span>{section.title}
              </h2>
              {section.paragraphs.map((text, j) => <p key={j} className="mb-5 text-lg leading-loose text-[#d2d2ce]">{text}</p>)}
            </section>
          ))}
          {!post.content && <p className="text-muted">النص الكامل لهذا المقال سيُضاف قريباً.</p>}

          <div className={`${box} mt-10`}>
            <div className="mb-5 flex items-center gap-4"><span className={iconBox}><LuTag /></span><b className="text-xl">الوسوم</b></div>
            <div className="flex flex-wrap gap-3">
              {post.tags.map((tag) => <span key={tag} className="rounded-full border border-[#333] bg-[#181818] px-5 py-1 text-[#bdbdb8]">#{tag}</span>)}
            </div>
          </div>

          <div className={`${box} mt-8 flex flex-wrap items-center justify-between gap-4`}>
            <div className="flex items-center gap-4"><span className={iconBox}><LuShare2 /></span><b className="text-xl">شارك المقال</b></div>
            <div className="flex gap-3 text-xl text-[#bdbdb8]">
              {[
                { icon: FaXTwitter, href: `https://twitter.com/intent/tweet?text=${shareText}&url=${share}`, label: "إكس" },
                { icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${share}`, label: "لينكدإن" },
                { icon: FaWhatsapp, href: `https://wa.me/?text=${shareText}%20${share}`, label: "واتساب" },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="grid size-14 place-items-center rounded-2xl border border-[#2c2c2c] bg-[#1d1d1d] hover:border-brand hover:text-brand"><Icon /></a>
              ))}
              <button onClick={copyLink} aria-label="نسخ الرابط"
                className="grid size-14 place-items-center rounded-2xl border border-[#2c2c2c] bg-[#1d1d1d] hover:border-brand hover:text-brand">
                {copied ? <LuCheck /> : <LuLink />}
              </button>
            </div>
          </div>

          <div className={`${box} mt-8 flex flex-col items-center gap-6 text-center sm:flex-row sm:text-start`}>
            <img src={post.author.avatar} alt={post.author.name} className="size-32 shrink-0 rounded-3xl border-4 border-brand-line object-cover" />
            <div>
              <small className="font-bold text-brand">كاتب المقال</small>
              <h3 className="text-3xl font-bold">{post.author.name}</h3>
              <span className="text-muted">{post.author.role}</span>
              <p className="mt-2 text-muted">{post.author.role} شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.</p>
            </div>
          </div>
        </article>

        <aside className="grid gap-8 lg:sticky lg:top-28">
          <div className="rounded-[26px] border border-line bg-[#131313] p-7">
            <div className="mb-5 flex items-center gap-4"><span className={iconBox}><LuList /></span><b className="text-xl">محتويات المقال</b></div>
            {sections.length === 0 ? (
              <p className="text-muted">لا توجد عناوين بعد.</p>
            ) : (
              <ol className="grid gap-1">
                {sections.map((s, i) => (
                  <li key={i}>
                    <a href={`#section-${i}`} className="flex items-center gap-3 rounded-lg py-2 text-[#a8a8a3] hover:text-brand">
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#222] text-xs font-bold text-[#8a8a85]">{i + 1}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-[26px] border border-line bg-[#131313] p-6 text-center">
            <div className="rounded-2xl bg-[#0b0b0b] px-2 py-5">
              <LuCalendar size={28} className="mx-auto text-brand" />
              <b className="block">{formatDate(post.date).split(" ").slice(0, 2).join(" ")}</b>
              <small className="text-xs text-[#6f6f6a]">تاريخ النشر</small>
            </div>
            <div className="rounded-2xl bg-[#0b0b0b] px-2 py-5">
              <LuClock size={28} className="mx-auto text-brand" />
              <b className="block">{post.readTime}</b>
              <small className="text-xs text-[#6f6f6a]">وقت القراءة</small>
            </div>
          </div>

          <div className="rounded-[26px] border border-brand-line bg-linear-to-b from-brand-dark to-[#170e07] p-7 text-center">
            <span className="mx-auto mb-3 grid size-16 place-items-center rounded-2xl bg-[#4a2410] text-3xl text-brand"><LuMail /></span>
            <b className="block text-xl">لا تفوّت جديدنا</b>
            <p className="mb-5 mt-1 text-muted">اشترك للحصول على أحدث المقالات</p>
            <Button to="/blog" square className="w-full">تصفح المزيد</Button>
          </div>
        </aside>
      </div>

      <section className="border-t border-[#1c1c1c] py-16">
        <div className="wrapper">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <span className={`${iconBox} size-16 text-3xl`}><LuImages /></span>
              <div><h2 className="text-3xl font-extrabold">مقالات قد تعجبك</h2><p className="text-[#7a7a75]">استكشف المزيد من المحتوى المميز</p></div>
            </div>
            <Link to="/blog" className="flex items-center gap-2 font-bold text-brand"><LuArrowLeft /> عرض الكل</Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} to={`/blog/${r.slug}`} className="group overflow-hidden rounded-[22px] border border-line bg-[#131313]">
                <div className="relative h-60">
                  <img src={r.image} alt={r.title} className="size-full object-cover" />
                  <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#131313]" />
                  <span className="absolute left-5 top-5 rounded-full bg-brand-gradient px-4 text-sm font-bold">{r.category}</span>
                </div>
                <div className="-mt-4 relative space-y-4 px-6 pb-6">
                  <h3 className="text-xl font-bold transition group-hover:text-brand">{r.title}</h3>
                  <div className="flex items-center justify-between text-sm text-[#7a7a75]">
                    <span className="flex items-center gap-2"><img src={r.author.avatar} alt="" className="size-8 rounded-full object-cover" />{r.author.name}</span>
                    <span>{r.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
