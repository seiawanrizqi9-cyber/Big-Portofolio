"use client"

import { type MotionProps, motion } from "framer-motion"
import React, { useEffect, useRef, useState } from "react"
import { cn } from "../lib/utils"
import { useNavigate } from "react-router-dom"

interface AnimatedSpanProps extends MotionProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export const AnimatedSpan = ({ children, delay = 0, className, ...props }: AnimatedSpanProps) => (
  <motion.div
    animate={{ opacity: 1, y: 0 }}
    className={cn("grid text-sm font-normal tracking-tight", className)}
    initial={{ opacity: 0, y: -5 }}
    transition={{ duration: 0.3, delay: delay / 1000 }}
    {...(props as any)}
  >
    {children}
  </motion.div>
)

interface TypingAnimationProps extends MotionProps {
  children: string
  className?: string
  duration?: number
  delay?: number
  as?: React.ElementType
}

export const TypingAnimation = ({
  children,
  className,
  duration = 60,
  delay = 0,
  as: Component = "span",
  ...props
}: TypingAnimationProps) => {
  if (typeof children !== "string") {
    throw new Error("TypingAnimation: children must be a string. Received:")
  }

  // Use motion() wrapper for dynamic components in framer-motion 
  const MotionComponent = motion(Component as any);

  const [displayedText, setDisplayedText] = useState<string>("")
  const [started, setStarted] = useState(false)
  const elementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStarted(true)
    }, delay)
    return () => clearTimeout(startTimeout)
  }, [delay])

  useEffect(() => {
    if (!started) {
      return
    }

    let i = 0
    const typingEffect = setInterval(() => {
      if (i < children.length) {
        setDisplayedText(children.substring(0, i + 1))
        i++
      } else {
        clearInterval(typingEffect)
      }
    }, duration)

    return () => {
      clearInterval(typingEffect)
    }
  }, [children, duration, started])

  return (
    <MotionComponent
      className={cn("text-sm font-normal tracking-tight", className)}
      ref={elementRef}
      {...(props as any)}
    >
      {displayedText}
    </MotionComponent>
  )
}

interface TerminalProps {
  children: React.ReactNode
  className?: string
}

export const Terminal = ({ children, className }: TerminalProps) => {
  return (
    <div
      className={cn(
        "z-0 h-full max-h-[400px] w-full max-w-lg rounded-xl border border-border bg-background shadow-2xl",
        className,
      )}
    >
      <div className="flex flex-col gap-y-2 border-b border-border p-4 bg-zinc-900/50 rounded-t-xl">
        <div className="flex flex-row gap-x-2">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <div className="h-3 w-3 rounded-full bg-yellow-500" />
          <div className="h-3 w-3 rounded-full bg-green-500" />
        </div>
      </div>
      <pre className="p-4">
        <code className="grid gap-y-1 overflow-auto font-mono">{children}</code>
      </pre>
    </div>
  )
}

const progressArrays = [
  [10, 17, 34, 51, 68, 91, 100],
  [7, 19, 29, 48, 61, 88, 100],
  [12, 25, 39, 52, 67, 94, 100]
];

export default function Opening() {
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Pick random array
    const selectedArray = progressArrays[Math.floor(Math.random() * progressArrays.length)];
    let index = 0;
    
    const interval = setInterval(() => {
      if (index < selectedArray.length) {
        setProgress(selectedArray[index]);
        index++;
      } else {
        clearInterval(interval);
        setSuccess(true);
        setTimeout(() => {
          navigate("/home");
        }, 1500); 
      }
    }, 400); // 400ms per step

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="fixed inset-0 flex items-center justify-center p-8 bg-zinc-950 font-mono">
      <div className="w-full max-w-lg flex flex-col gap-6">
        <div className="flex justify-between text-zinc-400 text-sm">
          <span>{success ? <span className="text-green-400">Loading success</span> : "Initializing..."}</span>
          <span className="text-zinc-100">{progress}%</span>
        </div>
        
        {/* Loading Bar */}
        <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-zinc-100 transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }} 
          />
        </div>
      </div>
    </div>
  )
}
