import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Link } from 'react-router-dom';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-[6px] font-semibold text-[13px] transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] text-[#f8fafc] border-none shadow-none hover:opacity-90',
        secondary:
          'bg-white/[0.05] text-[#f8fafc] border border-white/10 hover:bg-white/[0.1] shadow-none',
        ghost:
          'hover:bg-white/[0.05] text-[#94a3b8] hover:text-[#f8fafc]',
        outline:
          'border border-[#3b82f6] text-[#3b82f6] hover:bg-white/[0.05]',
      },
      size: {
        default: 'h-[36px] px-[16px] py-[8px]',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-[44px] px-[32px] text-[15px]',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  to?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, to, children, ...props }, ref) => {
    if (to) {
      return (
        <Link to={to} className={buttonVariants({ variant, size, className })}>
          {children}
        </Link>
      );
    }
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
