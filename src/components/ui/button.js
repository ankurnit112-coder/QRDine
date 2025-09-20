import React from 'react';
import { cn } from "../../utils";

const Button = React.forwardRef(({ 
  className = "",
  variant = "default",
  size = "default",
  asChild = false,
  children,
  ...props 
}, ref) => {
  const Component = asChild ? "span" : "button";

  const variants = {
    default: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    outline: "border-2 border-white bg-transparent text-white hover:bg-white/20 focus:ring-white",
    ghost: "bg-transparent text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800 focus:ring-gray-500",
    link: "text-red-600 hover:text-red-700 underline-offset-4 hover:underline focus:ring-red-500 p-0 h-auto"
  };

  const sizes = {
    default: "h-10 px-4 py-2 text-sm",
    sm: "h-8 px-3 py-1.5 text-xs",
    lg: "h-12 px-6 py-3 text-base",
    icon: "h-10 w-10 p-2"
  };

  const baseClasses = "inline-flex items-center justify-center rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none font-medium";
  
  return (
    <Component 
      ref={ref}
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
});

Button.displayName = "Button";

export { Button };