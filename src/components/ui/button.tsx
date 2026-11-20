import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Link, type LinkProps } from "@tanstack/react-router"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full font-bold uppercase tracking-widest transition-all duration-300 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
  {
    variants: {
      variant: {
        default: "gold-gradient text-background animate-idle-pulse hover:animate-none hover:shadow-[var(--shadow-glow-gold)] hover:scale-[1.02]",
        secondary: "bg-gold text-background hover:bg-white shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]",
        outline: "border border-gold/30 text-gold hover:border-gold hover:bg-white/5",
        ghost: "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 backdrop-blur-md",
        danger: "bg-rose-500 text-white hover:bg-rose-600 hover:shadow-[0_4px_15px_rgba(244,63,94,0.15)]",
        adminPrimary: "bg-gradient-to-br from-[#135A42] via-[#0b4833] to-[#111b21] text-white border border-gold/30 hover:shadow-gold/20 hover:border-gold/50 shadow-lg",
      },
      size: {
        default: "h-10 px-6 py-2 text-xs",
        sm: "h-9 px-5 py-2 text-[10px]",
        lg: "h-14 px-10 py-4 text-sm md:text-base",
        icon: "h-10 w-10",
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

// RouterLinkButton for tanstack router Links
export interface LinkButtonProps extends Omit<LinkProps, "className">, VariantProps<typeof buttonVariants> {
  className?: string
  children: React.ReactNode
}

const LinkButton = React.forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <Link
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
LinkButton.displayName = "LinkButton"

export { Button, buttonVariants, LinkButton }
