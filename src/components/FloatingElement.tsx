"use client";

import React, { useRef, useState, useEffect } from "react";
import { useAnimationFrame } from "framer-motion";

interface FloatProps {
  children?: React.ReactNode;
  speed?: number;
  amplitude?: number;
  phaseX?: number;
  phaseY?: number;
  className?: string;
}

export default function FloatingElement({
  children,
  speed = 1,
  amplitude = 12,
  phaseX = 0,
  phaseY = 1.5,
  className = "",
}: FloatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    
    // Scale down amplitude for mobile
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    setIsMobile(mobileQuery.matches);

    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    
    mediaQuery.addEventListener("change", onMotionChange);
    mobileQuery.addEventListener("change", onMobileChange);
    
    return () => {
      mediaQuery.removeEventListener("change", onMotionChange);
      mobileQuery.removeEventListener("change", onMobileChange);
    };
  }, []);

  useAnimationFrame((t) => {
    if (!ref.current || prefersReducedMotion) return;
    
    // t is in milliseconds, convert to seconds
    const time = t / 1000;
    
    const finalAmplitude = isMobile ? Math.min(amplitude, 6) : amplitude;
    
    const x = Math.sin(time * speed + phaseX) * finalAmplitude;
    const y = Math.cos(time * speed + phaseY) * finalAmplitude;
    
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
