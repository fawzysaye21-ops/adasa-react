
export default function Author({ author, size = "size-12" }) {
  return (
    <div className="flex items-center gap-3">
      <img src={author.avatar} alt={author.name} className={`${size} rounded-full border-2 border-[#333] object-cover`} />
      <div className="leading-snug">
        <b className="block">{author.name}</b>
        <small className="text-muted">{author.role}</small>
      </div>
    </div>
  );
}
