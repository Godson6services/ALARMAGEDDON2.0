
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className, ...props }) => {
  const baseClasses = 'py-3 px-6 rounded-full font-bold transition-all duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)]';
  
  const variantClasses = {
    primary: 'bg-[var(--bg-accent)] text-[var(--text-primary)] hover:bg-opacity-80 focus:ring-[var(--accent-glow)]',
    secondary: 'bg-transparent border border-[var(--bg-accent)] text-[var(--text-secondary)] hover:bg-[var(--bg-accent)] hover:text-[var(--text-primary)] focus:ring-[var(--text-secondary)]',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
