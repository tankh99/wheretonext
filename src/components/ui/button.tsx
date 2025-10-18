import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#a2171d] to-[#86c0d5] border-2 border-white/20 text-white hover:shadow-[0_0_30px_rgba(134,192,213,0.6)] transform hover:scale-105 active:scale-95",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border-2 border-white/20 text-white bg-transparent hover:bg-white/10",
        secondary:
          "bg-[#86c0d5]/20 border-2 border-[#86c0d5]/40 text-[#86c0d5] hover:bg-[#86c0d5]/30 hover:shadow-[0_0_20px_rgba(134,192,213,0.4)]",
        ghost: "text-white hover:bg-white/10",
        link: "text-[#86c0d5] underline-offset-4 hover:underline",
        danger:
          "bg-[#a2171d]/20 border-2 border-[#a2171d] text-[#a2171d] hover:bg-[#a2171d]/30 hover:shadow-[0_0_20px_rgba(162,23,29,0.4)]",
        glow:
          "bg-gradient-to-br from-[#a2171d] to-[#86c0d5] border-2 border-white/20 text-white shadow-[0_0_30px_rgba(162,23,29,0.6)] hover:shadow-[0_0_50px_rgba(134,192,213,0.8)] hover:scale-110",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3",
        lg: "h-11 rounded-xl px-8",
        xl: "h-14 rounded-2xl px-10 text-base",
        icon: "h-10 w-10",
        iconLg: "h-16 w-16 rounded-2xl text-3xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
