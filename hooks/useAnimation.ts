import { useEffect, useRef } from 'react';

export function useAnimation(
  threshold = 0.1,
  rootMargin = '0px'
) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('animate-in', 'show');
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin]);

  return ref;
}

export function useStaggeredAnimation(
  itemCount: number,
  baseDelay = 100,
  staggerDelay = 50
) {
  return Array.from({ length: itemCount }, (_, index) => ({
    style: {
      '--delay': `${baseDelay + (index * staggerDelay)}ms`,
    } as React.CSSProperties,
  }));
}