import { type ReactNode } from 'react';
import './Card.css';

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: 'primary' | 'secondary' | 'accent' | 'none';
  interactive?: boolean;
}

const Card = ({ children, className = '', glow = 'none', interactive = false }: CardProps) => {
  const baseClass = interactive ? 'glass-card interactive' : 'glass-card';
  const glowClass = glow !== 'none' ? `glow-${glow}` : '';
  
  return (
    <div className={`custom-card ${baseClass} ${glowClass} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
