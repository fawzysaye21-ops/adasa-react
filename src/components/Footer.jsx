import { useState } from "react";
import { Link } from "react-router-dom";
import { FaYoutube, FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";
import { site } from "../data/site";
import { categories } from "../data/categories";
import Button from "./Button";

const socials = [
  { icon: FaYoutube, url: site.social.youtube, label: "يوتيوب" },
  { icon: FaLinkedinIn, url: site.social.linkedin, label: "لينكدإن" },
  { icon: FaGithub, url: site.social.github, label: "جيت هب" },
  { icon: FaXTwitter, url: site.social.twitter, label: "إكس" },
];

export default function Footer() {
  const [done, setDone] = useState(false);
  const linkStyle = "block text-muted transition hover:text-white";
  const titleStyle = "mb-6 flex items-center gap-3 text-xl font-bold after:h-0.5 after:w-10 after:bg-amber";

  return (
    <footer id="footer" className="bg-[#0b0b0b]">
      <div className="wrapper grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        {/* عن الموقع */}
        <div>
          <div className="mb-4 flex items-center gap-3 text-3xl font-extrabold">
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-gradient text-3xl shadow-[0_0_24px_rgba(255,106,0,.3)]">ع</span>
            {site.name}
          </div>
          <p className="mb-6 max-w-sm text-muted">{site.description}</p>
          <div className="flex gap-2">
            {socials.map(({ icon: Icon, url, label }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="grid size-12 place-items-center rounded-xl border border-[#2b2b2b] bg-card text-muted transition hover:border-amber hover:text-amber">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className={titleStyle}>استكشف</h3>
          <div className="space-y-3">
            <Link to="/" className={linkStyle}>الرئيسية</Link>
            <Link to="/blog" className={linkStyle}>المدونة</Link>
            <Link to="/about" className={linkStyle}>من نحن</Link>
          </div>
        </div>

        <div>
          <h3 className={titleStyle}>التصنيفات</h3>
          <div className="space-y-3">
            {categories.slice(0, 4).map((c) => (
              <Link key={c.name} to="/blog" className={linkStyle}>{c.name}</Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className={titleStyle}>ابق على اطلاع</h3>
          <p className="mb-4 text-muted">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          {done ? (
            <p className="font-bold text-amber">تم الاشتراك بنجاح.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="grid gap-3">
              <input type="email" required placeholder="أدخل بريدك الإلكتروني"
                className="h-14 rounded-2xl border border-[#2b2b2b] bg-ink px-5 outline-none focus:border-brand" />
              <Button className="h-16">اشترك</Button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-[#222]">
        <div className="wrapper flex flex-wrap justify-between gap-4 py-6 text-sm text-[#85857f]">
          <span>© 2026 {site.name}. صنع بكل <span className="text-brand">♥</span> جميع الحقوق محفوظة.</span>
          <span className="flex gap-6"><a href="#footer" className="hover:text-white">سياسة الخصوصية</a><a href="#footer" className="hover:text-white">شروط الخدمة</a></span>
        </div>
      </div>
    </footer>
  );
}
