import { useState } from "react";
import { LuMail } from "react-icons/lu";
import Button from "./Button";

const avatars = ["salem", "mohamed", "ibrahim"];

export default function Newsletter() {
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <section className="py-20">
      <div className="wrapper">
        <div className="mx-auto max-w-4xl rounded-[28px] border border-[#2b2b2b] bg-card px-6 py-16 text-center">
          <div className="mx-auto mb-7 grid size-20 place-items-center rounded-2xl bg-brand-gradient">
            <LuMail size={36} />
          </div>
          <h2 className="text-3xl font-extrabold md:text-5xl">
            اشترك في <span className="bg-linear-to-r from-amber to-brand bg-clip-text text-transparent">نشرتنا الإخبارية</span>
          </h2>
          <p className="mb-8 mt-3 text-lg text-muted">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

          {done ? (
            <p className="font-bold text-amber">تم الاشتراك بنجاح. شكراً لانضمامك.</p>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="أدخل بريدك الإلكتروني"
                className="h-16 flex-1 rounded-xl border border-[#2b2b2b] bg-ink px-5 outline-none focus:border-brand"
              />
              <Button square className="h-16">اشترك الآن</Button>
            </form>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-sm text-[#8a8a85]">
            <span className="flex">
              {avatars.map((a) => (
                <img key={a} src={`/images/authors/${a}.jpg`} alt="" className="-ms-2 size-9 rounded-full border-2 border-card object-cover first:ms-0" />
              ))}
            </span>
            <span>انضم لـ <b className="text-white">+10,000</b> مصور</span>
            <span>بدون إزعاج</span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </div>
    </section>
  );
}
