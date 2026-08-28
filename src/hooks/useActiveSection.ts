"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const sectionIds = ["about", "experience", "projects", "education"];

export function useActiveSection() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("about");

  useEffect(() => {
    if (pathname !== "/") return;

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-40% 0px -55% 0px",
          threshold: 0,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [pathname]);

  return pathname === "/" ? activeSection : "";
}
