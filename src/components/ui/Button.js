import Link from "next/link";

const variants = {
  primary:
    "bg-accent-strong text-white hover:bg-accent-text focus-visible:outline-orange",
  secondary:
    "border border-navy/20 bg-transparent text-navy hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-navy",
  outline:
    "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-navy focus-visible:outline-white",
  dark: "bg-navy text-white hover:bg-navy/90 focus-visible:outline-navy",
};

const sizes = {
  md: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-12 px-6 py-3 text-base",
};

/**
 * Shared call-to-action.
 * Pass `href` to render a Next.js Link (for navigation).
 * Omit `href` to render a native button (for forms).
 */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-sm font-heading font-semibold tracking-wide",
    "transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    className,
  ].join(" ");

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
