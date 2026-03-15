"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-20 px-4 md:px-8", className)}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
}

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

export function FadeIn({ children, delay = 0, direction = "up", className }: FadeInProps) {
  const directions = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 },
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directions[direction] 
      }}
      whileInView={{ 
        opacity: 1, 
        x: 0, 
        y: 0 
      }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay, 
        ease: [0.22, 1, 0.36, 1] 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Button({ 
  children, 
  variant = "primary", 
  className, 
  href,
  ...props 
}: { 
  children: ReactNode; 
  variant?: "primary" | "secondary" | "outline"; 
  className?: string;
  href?: string;
  [key: string]: any;
}) {
  const variants = {
    primary: "bg-purple-600 text-white hover:bg-purple-700 shadow-lg shadow-purple-600/30",
    secondary: "bg-white text-purple-600 hover:bg-slate-50 shadow-lg",
    outline: "bg-transparent border-2 border-purple-600 text-purple-600 hover:bg-purple-50",
  };

  const baseClasses = "px-8 py-4 rounded-full font-bold transition-all active:scale-95 inline-block text-center";

  if (href) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={cn(baseClasses, variants[variant], className)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      className={cn(baseClasses, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
