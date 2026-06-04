import React from 'react';
import styles from './Block.module.css';

interface BlockProps {
  children?: React.ReactNode;
  isAnimated?: boolean;
  className?: string;
}

export function Block({ children, isAnimated = false, className = '' }: BlockProps) {
  return (
    <div className={`${styles.block} ${isAnimated ? styles.animated : ''} ${className}`}>
      {children}
    </div>
  );
}

 
