import { Link } from "react-router-dom";
import { LuUsers, LuNewspaper, LuPenTool, LuBookOpen, LuTarget, LuZap, LuHandshake, LuRefreshCw, LuMail, LuCheck } from "react-icons/lu";
import { FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";
import { posts } from "../data/posts";
import { site } from "../data/site";
import Tag from "../components/Tag";
import SectionHeader from "../components/SectionHeader";

const stats = [
  { icon: LuUsers, value: "2+ مليون", label: "قارئ شهرياً" },
  { icon: LuNewspaper, value: "500+", label: "مقالة منشورة" },
  { icon: LuPenTool, value: "50+", label: "كاتب خبير" },
  { icon: LuBookOpen, value: "15+", label: "تصنيف" },
];

const values = [
  { icon: LuTarget, title: "الجودة أولاً", text: "محتوى مدروس ومكتوب بخبرة" },
  { icon: LuZap, title: "تركيز عملي", text: "أمثلة واقعية يمكنك تطبيقها اليوم" },
  { icon: LuHandshake, title: "المجتمع", text: "تعلم مع آلاف المصورين" },
  { icon: LuRefreshCw, title: "دائماً محدث", text: "أحدث الاتجاهات وأفضل الممارسات" },
];

export default function About() {
  const authors = posts.map((p) => p.author);

  return (
    <>
      <section className="bg-grid px-4 py-24 text-center">
        <Tag>من نحن</Tag>
        <h1 className="mx-auto mt-5 max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          مهمتنا هي <span className="text-amber">الإعلام والإلهام</span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-xl leading-loose text-muted">
          مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون
          بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
        </p>
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-3xl border border-line bg-[#141414] px-4 py-6">
              <Icon size={30} className="mx-auto text-brand" />
              <b className="block text-3xl font-extrabold text-amber">{value}</b>
              <span className="text-sm text-muted">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-panel py-20">
        <div className="wrapper">
          <div className="mb-12 text-center">
            <h2 className="inline-flex items-center gap-4 text-4xl font-extrabold md:text-5xl before:h-10 before:w-1.5 before:rounded before:bg-amber after:h-10 after:w-1.5 after:rounded after:bg-amber">
              قيمنا
            </h2>
            <p className="mt-3 text-xl text-muted">المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>
          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="group rounded-[22px] border border-line bg-card p-8 text-center transition hover:border-[#5a3410] hover:bg-[#2a1c10]">
                <Icon size={46} className="mx-auto mb-3 text-brand" />
                <h3 className="text-2xl font-bold transition group-hover:text-brand">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrapper">
          <SectionHeader center tag="فريقنا" title="تعرف على كتابنا" text="فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع." />
          <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {authors.map((author) => (
              <div key={author.name} className="group rounded-[22px] border border-line bg-card px-5 pb-7 pt-6 text-center transition hover:border-[#5a3410]">
                <div className="relative mx-auto mb-5 size-32">
                  <img src={author.avatar} alt={author.name} className="size-full rounded-full border-4 border-[#2c2c2c] object-cover transition group-hover:border-[#6b3410]" />
                  <span className="absolute bottom-1 right-0 grid size-7 place-items-center rounded-full bg-brand"><LuCheck size={14} strokeWidth={3} /></span>
                </div>
                <b className="block text-xl">{author.name}</b>
                <span className="mb-4 block text-brand">{author.role}</span>
                {/* أيقونات شكل بس - حط روابط الحسابات الحقيقية لما تتوفر من الباك إند */}
                <div className="flex justify-center gap-3 text-[#8a8a85]">
                  {[FaLinkedinIn, FaGithub, FaXTwitter].map((Icon, i) => (
                    <span key={i} className="grid size-11 place-items-center rounded-xl bg-line"><Icon size={18} /></span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-linear-to-br from-[#f94d00] via-brand to-[#f0b000] px-4 py-24 text-center">
        <h2 className="text-3xl font-extrabold md:text-5xl">لديك أسئلة؟ دعنا نتحدث!</h2>
        <p className="mx-auto mb-9 mt-4 max-w-3xl text-lg text-white/90">
          نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
        </p>
        <div className="flex flex-wrap justify-center gap-5">
          <a href={`mailto:${site.email}`} className="flex h-[74px] items-center gap-3 rounded-2xl bg-black px-10 font-bold"><LuMail /> تواصل معنا</a>
          <Link to="/blog" className="flex h-[74px] items-center rounded-2xl border border-white/50 bg-white/10 px-10 font-bold">تصفح المقالات</Link>
        </div>
      </section>
    </>
  );
}
