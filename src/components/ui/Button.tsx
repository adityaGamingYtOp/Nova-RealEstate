import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-sans tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

    const variantStyles = {
      primary:
        "bg-[#121314] text-[#f9f8f5] hover:bg-[#282a2d] active:scale-[0.98] focus-visible:ring-[#121314] border border-[#121314]",
      secondary:
        "bg-[#2b362f] text-[#f9f8f5] hover:bg-[#3d4a42] active:scale-[0.98] focus-visible:ring-[#2b362f] border border-[#2b362f]",
      outline:
        "bg-transparent text-[#121314] border border-[#d0ccc2] hover:border-[#121314] hover:bg-[#121314]/5 active:scale-[0.98] focus-visible:ring-[#121314]",
      ghost:
        "bg-transparent text-[#121314] hover:bg-[#121314]/5 active:scale-[0.98] focus-visible:ring-[#121314]",
    };

    const sizeStyles = {
      sm: "text-xs px-3.5 py-1.5 uppercase tracking-wider rounded-sm",
      md: "text-sm px-6 py-2.5 uppercase tracking-widest rounded-sm",
      lg: "text-base px-8 py-3.5 uppercase tracking-widest rounded-sm",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <span>Processing</span>
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
