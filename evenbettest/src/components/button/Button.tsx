import styles from './Button.module.css';

interface ButtonProps {
  onClick: () => void;
  disabled: boolean;
  timer: number;
}

export function Button({ onClick, disabled, timer }: ButtonProps) {
  return (
    <button className={styles.button} onClick={onClick} disabled={disabled}>
      {disabled ? `${timer}` : 'START'}
    </button>
  );
}
