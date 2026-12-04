import Link from "next/link";

const variants = {
  primary:
    "bg-gold text-charcoal-deep hover:bg-gold-hover focus-visible:outline-gold",
  secondary:
    "border border-charcoal/25 bg-transparent text-charcoal-deep hover:border-charcoal hover:bg-charcoal hover:text-white focus-visible:outline-charcoal",
  outline:
    "border border-white/45 bg-transparent text-white hover:border-gold hover:bg-gold hover:text-charcoal-deep focus-visible:outline-gold",
  dark: "bg-charcoal text-white hover:bg-charcoal-deep focus-visible:outline-charcoal",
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
    "transition-[color,background-color,border-color,transform,box-shadow] duration-200 ease-out",
    "hover:-translate-y-0.5 active:translate-y-0",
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
