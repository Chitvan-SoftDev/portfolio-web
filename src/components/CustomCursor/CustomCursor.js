import React, { useEffect, useRef } from 'react';
import './CustomCursor.css';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [role="tab"], [role="option"], label[for]';

export default function CustomCursor({ theme }) {
  const innerRef = useRef(null);
  const outerRef = useRef(null);

  useEffect(() => {
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!inner || !outer) return;

    let mouseX = -100;
    let mouseY = -100;
    let outerX = -100;
    let outerY = -100;
    let rafId = null;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;

    const applyInnerTransform = () => {
      const scale = isPressed ? 0.85 : isHovering ? 1.25 : 1;
      inner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    const applyOuterTransform = () => {
      const scale = isPressed ? 0.9 : isHovering ? 1.75 : 1;
      outer.style.transform = `translate3d(${outerX}px, ${outerY}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    const tick = () => {
      const dx = mouseX - outerX;
      const dy = mouseY - outerY;
      outerX += dx * 0.16;
      outerY += dy * 0.16;
      applyOuterTransform();

      // Stop the RAF loop once the trailing ring has settled — 0% CPU when idle
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        outerX = mouseX;
        outerY = mouseY;
        applyOuterTransform();
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const setVisibility = (visible) => {
      if (isVisible === visible) return;
      isVisible = visible;
      const opacity = visible ? '1' : '0';
      inner.style.opacity = opacity;
      outer.style.opacity = opacity;
    };

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!isVisible) {
        outerX = mouseX;
        outerY = mouseY;
        setVisibility(true);
      }
      applyInnerTransform();
      scheduleTick();
    };

    const onPointerOver = (event) => {
      const nextHover = Boolean(
        event.target && event.target.closest && event.target.closest(INTERACTIVE_SELECTOR)
      );
      if (nextHover !== isHovering) {
        isHovering = nextHover;
        outer.classList.toggle('is-hovering', isHovering);
        applyInnerTransform();
        applyOuterTransform();
      }
    };

    const onPointerDown = () => {
      isPressed = true;
      applyInnerTransform();
      applyOuterTransform();
    };

    const onPointerUp = () => {
      isPressed = false;
      applyInnerTransform();
      applyOuterTransform();
    };

    const onMouseLeave = () => setVisibility(false);

    document.documentElement.classList.add('has-custom-cursor');
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const isLight = theme === 'light';

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div
        ref={outerRef}
        className={`custom-cursor-outer ${isLight ? 'is-light' : ''}`}
      />
      <div
        ref={innerRef}
        className={`custom-cursor-inner ${isLight ? 'is-light' : ''}`}
      />
    </div>
  );
}
