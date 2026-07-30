import { useEffect, useRef, useState } from 'react';

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [text, setText] = useState('');
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    // Only enable on desktop
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  useEffect(() => {
    if (!isDesktop || window.matchMedia('(hover: none)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let outlineX = -100;
    let outlineY = -100;
    
    let isHovering = false;
    let animationFrame;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const checkHover = (e) => {
      const target = e.target;
      const isInteractive = target.closest('a, button, input, [role="button"]');
      const hasView = target.closest('[data-cursor="view"]');
      
      if (hasView) {
        isHovering = true;
        setText('View');
        if (cursorRef.current) cursorRef.current.classList.add('scale-[2.5]', 'bg-brand-primary/10', 'border-transparent');
        if (cursorDotRef.current) cursorDotRef.current.classList.add('opacity-0');
      } else if (isInteractive) {
        isHovering = true;
        setText('');
        if (cursorRef.current) cursorRef.current.classList.add('scale-[1.5]', 'bg-brand-primary/10');
      } else {
        isHovering = false;
        setText('');
        if (cursorRef.current) cursorRef.current.classList.remove('scale-[1.5]', 'scale-[2.5]', 'bg-brand-primary/10', 'border-transparent');
        if (cursorDotRef.current) cursorDotRef.current.classList.remove('opacity-0');
      }
    };

    const animate = () => {
      // Smooth follow for the outline
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', checkHover);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', checkHover);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrame);
    };
  }, [isDesktop, isVisible]);

  if (!isDesktop) return null;

  return (
    <>
      <div 
        ref={cursorRef}
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-primary/50 pointer-events-none z-[9999] transition-all duration-300 ease-out flex items-center justify-center ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ willChange: 'transform' }}
      >
        <span className="text-[8px] font-bold text-brand-primary tracking-widest">{text}</span>
      </div>
      <div 
        ref={cursorDotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-brand-primary pointer-events-none z-[9999] transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ willChange: 'transform' }}
      />
    </>
  );
};
