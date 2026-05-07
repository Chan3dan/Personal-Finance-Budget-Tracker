import { useEffect, useRef, useState } from "react";

export function useCountUp(targetValue, duration = 700) {
  const [displayValue, setDisplayValue] = useState(0);
  const latestValue = useRef(0);

  useEffect(() => {
    let frameId;
    const startTime = performance.now();
    const startValue = latestValue.current;
    const change = Number(targetValue) - startValue;

    function animate(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(startValue + change * easedProgress);

      latestValue.current = nextValue;
      setDisplayValue(nextValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    }

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [targetValue, duration]);

  return displayValue;
}
