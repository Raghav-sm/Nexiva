import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  children, 
  className = '',
  icon,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg";
  
  const variants = {
    primary: "bg-brand-indigo hover:bg-brand-purple text-white shadow-lg shadow-brand-indigo/30 border border-transparent focus:ring-brand-indigo",
    secondary: "bg-brand-slate text-white hover:bg-slate-700 focus:ring-slate-500",
    outline: "bg-transparent border-2 border-brand-indigo text-brand-indigo hover:bg-brand-indigo/5 focus:ring-brand-indigo",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-brand-indigo focus:ring-gray-200"
  };

  const sizes = {
    sm: "text-sm px-3 py-1.5 gap-1.5",
    md: "text-base px-5 py-2.5 gap-2",
    lg: "text-lg px-8 py-3.5 gap-2.5"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
      {icon && <span className="ml-1">{icon}</span>}
    </button>
  );
};

export default Button;