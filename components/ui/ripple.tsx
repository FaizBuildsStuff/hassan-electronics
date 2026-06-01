"use client";

import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react"
import { cn } from "@/lib/utils"

interface RippleProps extends ComponentPropsWithoutRef<"div"> {
  mainCircleSize?: number
  mainCircleOpacity?: number
  numCircles?: number
}

export const Ripple = React.memo(function Ripple({
  // Increased base size from 210 to 300
  mainCircleSize = 300, 
  mainCircleOpacity = 0.24,
  numCircles = 8,
  className,
  ...props
}: RippleProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 select-none",
        className
      )}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        // Increased increment from 70 to 100 for wider spacing
        const size = mainCircleSize + i * 100 
        const opacity = mainCircleOpacity - i * 0.03
        const animationDelay = `${i * 0.06}s`

        return (
          <div
            key={i}
            className="absolute rounded-full border border-zinc-950/20 bg-zinc-950/5 shadow-xl"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              animationDelay,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%) scale(1)",
              animation: `ripple 3s linear ${animationDelay} infinite`,
            } as CSSProperties}
          />
        )
      })}
      
      <style jsx>{`
        @keyframes ripple {
          0% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.2); }
          100% { transform: translate(-50%, -50%) scale(1); }
        }
      `}</style>
    </div>
  )
})

Ripple.displayName = "Ripple"