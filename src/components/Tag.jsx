export default function Tag({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-dark px-5 py-1 text-sm text-brand">
      {children}
      <span className="size-2 rounded-full bg-brand" />
    </span>
  );
}
