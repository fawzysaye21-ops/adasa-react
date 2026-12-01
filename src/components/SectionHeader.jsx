import Tag from "./Tag";

export default function SectionHeader({ tag, title, text, action, center = false }) {
  return (
    <div className={`mb-12 flex flex-wrap items-end justify-between gap-6 ${center ? "flex-col items-center text-center" : ""}`}>
      <div>
        {tag && <Tag>{tag}</Tag>}
        <h2 className="mt-4 text-4xl font-extrabold md:text-6xl">{title}</h2>
        {text && <p className="mt-2 text-xl text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}
