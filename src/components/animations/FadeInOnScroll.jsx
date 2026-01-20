import { useEffect, useRef, useState } from 'react';

export default function FadeInOnScroll({
  children,
  blur = false,
  duration = 700,
  delay = 0,
  threshold = 0.15,
  className = '',
  style,
  ...props
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`fadeIn ${blur ? 'fadeIn--blur' : ''} ${visible ? 'fadeIn--visible' : ''} ${className}`}
      style={{
        '--fadein-duration': `${duration}ms`,
        '--fadein-delay': `${delay}ms`,
        ...(style || {})
      }}
      {...props}
    >
      {children}
    </div>
  );
}
