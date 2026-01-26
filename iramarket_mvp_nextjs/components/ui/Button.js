import Link from 'next/link'; // Assuming Next.js Link for anchor tags
import { cva } from 'class-variance-authority'; // For managing Tailwind classes conditionally

// --- Button Styles ---
// This defines the base styles and variants for the button.
// You can customize these according to your design system.
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-iramarket-green text-white hover:bg-iramarket-green-dark",
        destructive: "bg-red-500 text-white hover:bg-red-600",
        outline: "border border-iramarket-green text-iramarket-green hover:bg-iramarket-green-light/10",
        secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
        ghost: "hover:bg-gray-100 hover:text-gray-900",
        link: "text-iramarket-green underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = ({
  className,
  variant,
  size,
  asChild = false,
  href, // For Next.js Link
  ...props
}) => {
  const Comp = asChild && href ? Link : asChild ? 'div' : 'button';

  if (Comp === Link) {
    return (
      <Link
        href={href}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  }

  return (
    <Comp
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
};

export { Button, buttonVariants };
