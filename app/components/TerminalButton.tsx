import { Link } from '@remix-run/react';
import { ReactNode } from 'react';

interface TerminalButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'green' | 'blue' | 'yellow' | 'none';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export default function TerminalButton({ 
  children, 
  to, 
  href,
  onClick, 
  variant = 'none', 
  size = 'md',
  className = '',
  disabled = false,
}: TerminalButtonProps) {
  const buttonClasses = `terminal-button-${variant}-${size} ${className} ${disabled ? 'terminal-button--disabled' : ''}`;
  
  // External link
  if (href && !disabled) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        <div className={buttonClasses}>
          {children}
        </div>
      </a>
    );
  }
  
  // Internal link
  if (to && !disabled) {
    return (
      <Link to={to}>
        <div className={buttonClasses}>
          {children}
        </div>
      </Link>
    );
  }
  
  // Button with onClick
  return (
    <div className={buttonClasses} onClick={onClick}>
      {children}
    </div>
  );
} 