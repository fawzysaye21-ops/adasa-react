import { LuArrowLeft, LuInfo, LuNewspaper, LuUsers, LuFolder, LuPenTool } from "react-icons/lu";
import Tag from "../Tag";
import Button from "../Button";

const stats = [
  { icon: LuNewspaper, value: "50+", label: "مقالة" },
  { icon: LuUsers, value: "10+ ألف", label: "قارئ" },
  { icon: LuFolder, value: "4", label: "تصنيفات" },
  { icon: LuPenTool, value: "6", label: "كاتب" },
];

export default function Hero() {
  return (
    <section className="bg-grid px-4 pb-20 pt-12 text-center">
      <Tag>مرحباً بك في عدسة</Tag>
      <h1 className="mt-8 text-5xl font-extrabold leading-tight md:text-7xl lg:text-8xl">
        اكتشف <span className="text-amber">فن</span>
        <br />
        التصوير الفوتوغرافي
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-xl leading-loose text-muted md:text-2xl">
        انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-5">
        <Button to="/blog" className="h-[72px]"><LuArrowLeft /> استكشف المقالات</Button>
        <Button to="/about" variant="ghost" className="h-[72px]">اعرف المزيد <LuInfo /></Button>
      </div>

      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="rounded-3xl border border-line bg-[#141414] px-4 py-5">
            <Icon size={30} className="mx-auto text-brand" />
            <b className="block text-3xl font-extrabold text-amber">{value}</b>
            <span className="text-sm text-muted">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
