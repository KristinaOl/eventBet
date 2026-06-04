import styles from './Circle.module.css'

interface CircleProps {
    visible: boolean;
}

export function Circle({visible}: CircleProps) {
    if(!visible) return null
  return (
    <div className={styles.circle} />
  )
}

