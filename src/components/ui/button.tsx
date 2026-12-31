import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-transparent text-base font-semibold whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 ease-out outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  {
    variants: {
      variant: {
        default: "bg-ink text-paper hover:bg-brand hover:text-brand-foreground",
        brand: "bg-brand text-brand-foreground hover:bg-ink hover:text-paper",
        outline:
          "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper aria-expanded:bg-ink aria-expanded:text-paper aria-pressed:bg-ink aria-pressed:text-paper",
        secondary: "bg-paper-2 text-ink hover:bg-paper-3",
        ghost:
          "text-ink hover:bg-paper-3 aria-expanded:bg-paper-3 aria-pressed:bg-paper-3",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-ink decoration-2 underline-offset-4 hover:underline active:scale-none",
      },
      size: {
        default: "h-10 gap-1.5 px-4",
        xs: "h-7 gap-1 px-2.5 text-sm",
        sm: "h-9 gap-1.5 px-3.5 text-[0.9375rem]",
        lg: "h-11 gap-2 px-5",
        pill: "h-11 gap-2 px-4.5 text-[1.0625rem]",
        icon: "size-10",
        "icon-xs": "size-7 text-sm",
        "icon-sm": "size-9",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
