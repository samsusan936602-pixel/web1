import { createElement, ReactNode, useEffect, useRef, useState } from "react";

type RevealElement = "div" | "section" | "article" | "aside" | "header" | "footer";

type RevealProps = {
  children: ReactNode;
  as?: RevealElement;
  className?: string;
  delay?: number;
};

export function Reveal({ children, as = "div", className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `motion-reveal ${isVisible ? "is-visible" : ""} ${className}`.trim(),
      style: delay ? { transitionDelay: `${delay}ms` } : undefined
    },
    children
  );
}
