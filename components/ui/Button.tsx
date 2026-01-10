import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center transition-all duration-300 font-serif tracking-wide uppercase disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gold-400 text-luxury-black hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]",
    outline: "border border-gold-400/50 text-gold-200 hover:border-gold-400 hover:text-gold-400 hover:bg-gold-900/10",
    ghost: "text-zinc-400 hover:text-gold-300 hover:bg-white/5",
  };

  const sizes = {
    sm: "text-xs px-4 py-2",
    md: "text-sm px-8 py-4",
    lg: "text-base px-10 py-5",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {icon && <span className="ml-3 group-hover:translate-x-1 transition-transform">{icon}</span>}
    </button>
  );
};

export default Button;