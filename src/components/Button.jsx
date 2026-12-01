import { Link } from "react-router-dom";

const variants = {
  primary: "bg-brand-gradient text-white",
  ghost: "border border-white/20 text-white hover:border-white/50",
  dark: "bg-black text-white",
  outline: "border border-white/50 bg-white/10 text-white",
};

export default function Button({ to, href, variant = "primary", square = false, className = "", children, ...props }) {
  const classes = `inline-flex h-14 items-center justify-center gap-2 px-8 font-bold transition hover:brightness-110 ${
    square ? "rounded-2xl" : "rounded-full"
  } ${variants[variant]} ${className}`;

  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>;
  if (href) return <a href={href} className={classes} {...props}>{children}</a>;
  return <button className={classes} {...props}>{children}</button>;
}
