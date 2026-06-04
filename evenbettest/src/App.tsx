import { useState, useRef, useCallback, useEffect } from 'react';
import { Block, Circle, Button } from './components';
import styles from './App.module.css';

function App() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showCircle, setShowCircle] = useState(false);
  const [timer, setTimer] = useState(5);
  const [circlePosition, setCirclePosition] = useState({ x: 0, y: 0 });
  const [isFlying, setIsFlying] = useState(false);
  
  const block1Ref = useRef<HTMLDivElement>(null);
  const block2Ref = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const flightStartTimeRef = useRef<number>(0);
  const timerIntervalRef = useRef<number>(0);


  const getBlockCenter = useCallback((element: HTMLDivElement | null) => {
    if (!element) return { x: 0, y: 0 };
    const rect = element.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  }, []);

  const animateFlight = useCallback(() => {
    const startPos = getBlockCenter(block1Ref.current);
    const endPos = getBlockCenter(block2Ref.current);
    
    if (!startPos || !endPos) return;
    
    const startX = startPos.x;
    const startY = startPos.y;
    const deltaX = endPos.x - startX;
    const deltaY = endPos.y - startY;
    const duration = 2000;
    
    const animate = (currentTime: number) => {
      if (flightStartTimeRef.current === 0) {
        flightStartTimeRef.current = currentTime;
      }
      
      const elapsed = currentTime - flightStartTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      const currentX = startX + deltaX * easeProgress;
      const currentY = startY + deltaY * easeProgress;
      
      setCirclePosition({ x: currentX, y: currentY });
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setShowCircle(false);
        setIsFlying(false);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      }
    };
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    flightStartTimeRef.current = 0;
    animationRef.current = requestAnimationFrame(animate);
  }, [getBlockCenter]);


  useEffect(() => {
    if (isAnimating && timer > 0) {
      timerIntervalRef.current = window.setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (timer === 0 && isAnimating) {
      const timeoutId = setTimeout(() => {
        setIsAnimating(false);
        setTimer(5);
      }, 0);
      
      return () => clearTimeout(timeoutId);
    }
    
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [isAnimating, timer]);


  useEffect(() => {
    if (!isFlying) return;
    
    const handleResize = () => {
      if (isFlying && flightStartTimeRef.current) {
        const currentStartPos = getBlockCenter(block1Ref.current);
        const currentEndPos = getBlockCenter(block2Ref.current);
        if (currentStartPos && currentEndPos) {
          const elapsed = performance.now() - flightStartTimeRef.current;
          const progress = Math.min(elapsed / 2000, 1);
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          
          const currentX = currentStartPos.x + (currentEndPos.x - currentStartPos.x) * easeProgress;
          const currentY = currentStartPos.y + (currentEndPos.y - currentStartPos.y) * easeProgress;
          
          setCirclePosition({ x: currentX, y: currentY });
        }
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isFlying, getBlockCenter]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, []);

  const handleStart = () => {
    if (isAnimating) return;
    

    const currentBlock1Position = getBlockCenter(block1Ref.current);
    
  
    setCirclePosition({
      x: currentBlock1Position.x,
      y: currentBlock1Position.y
    });
    
    setShowCircle(true);
    setIsFlying(true);
    setIsAnimating(true);
    setTimer(5);
    
    animateFlight();
  };

  return (
    <div className={styles.app}>
      <div className={styles.blocksContainer}>
        <div ref={block1Ref} className={styles.blockWrapper}>
          <Block isAnimated={true}>
            <div className={styles.circlePlaceholder}></div>
            {1}
          </Block>
        </div>
        
        <div ref={block2Ref} className={styles.blockWrapper}>
          <Block isAnimated={false}>
            {2}
          </Block>
        </div>
      </div>
      
      <Button 
        onClick={handleStart}
        disabled={isAnimating}
        timer={timer}
      />
      
      {(showCircle || isFlying) && (
        <div
          ref={circleRef}
          className={styles.flyingCircle}
          style={{
            left: `${circlePosition.x - 30}px`,
            top: `${circlePosition.y - 30}px`,
          }}
        >
          <Circle visible={true} />
        </div>
      )}
    </div>
  );
}

export default App;