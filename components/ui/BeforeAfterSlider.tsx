import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  alt: string;
  beforeFilter?: string;
}

const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ before, after, alt, beforeFilter }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;

    const { left, width } = containerRef.current.getBoundingClientRect();
    let clientX;

    if ('touches' in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = (event as React.MouseEvent).clientX;
    }

    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  const handleMouseDown = () => setIsDragging(true);

  // Allow dragging even if mouse leaves the specific container
  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        if (!containerRef.current) return;
        const { left, width } = containerRef.current.getBoundingClientRect();
        const position = ((e.clientX - left) / width) * 100;
        setSliderPosition(Math.min(100, Math.max(0, position)));
      }
    };

    if (isDragging) {
      window.addEventListener('mouseup', handleGlobalMouseUp);
      window.addEventListener('mousemove', handleGlobalMouseMove);
    }

    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[400px] md:h-[500px] overflow-hidden cursor-ew-resize select-none group"
      onMouseMove={!isDragging ? (e) => handleMove(e) : undefined} 
      onTouchMove={handleMove}
      onMouseDown={handleMouseDown}
      onTouchStart={handleMouseDown}
    >
      {/* After Image (Background) */}
      <img 
        src={after} 
        alt={`After ${alt}`} 
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />
      
      {/* Label After */}
      <div className="absolute top-4 right-4 z-10 bg-gold-500/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest text-black font-bold pointer-events-none">
        After
      </div>

      {/* Before Image (Foreground - Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img 
          src={before} 
          alt={`Before ${alt}`} 
          className="absolute inset-0 w-full h-full object-cover"
          style={beforeFilter ? { filter: beforeFilter } : undefined}
          draggable={false}
        />
        {/* Label Before */}
        <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest text-white border border-white/10 pointer-events-none">
          Before
        </div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-gold-400 cursor-ew-resize z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gold-400 rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
          <ArrowLeftRight size={14} className="text-luxury-black" />
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;