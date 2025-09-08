import React, { useCallback, useEffect, useRef, useState } from "react"
import { motion, useMotionTemplate, useMotionValue } from "framer-motion"
import { Card } from "@/components/ui/card"

function useMousePosition(proximityRange = 400) {
  const wrapperRef = useRef(null)
  const [mouseState, setMouseState] = useState({
    x: 0,
    y: 0,
    isWithinRange: false,
  })

  const handlePointerMove = useCallback((e) => {
    if (!wrapperRef.current) return
    const bounds = wrapperRef.current.getBoundingClientRect()
    const { clientX, clientY } = e

    const inRange =
      clientX >= bounds.left - proximityRange &&
      clientX <= bounds.right + proximityRange &&
      clientY >= bounds.top - proximityRange &&
      clientY <= bounds.bottom + proximityRange

    setMouseState({ x: clientX, y: clientY, isWithinRange: inRange })
  }, [proximityRange])

  useEffect(() => {
    document.addEventListener("pointermove", handlePointerMove)
    return () => document.removeEventListener("pointermove", handlePointerMove)
  }, [handlePointerMove])

  return { wrapperRef, mouseState }
}

function useCardActivation(ref, globalX, globalY, isWithinRange, radius) {
  const localX = useMotionValue(-radius)
  const localY = useMotionValue(-radius)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!ref.current || !isWithinRange) {
      setActive(false)
      localX.set(-radius)
      localY.set(-radius)
      return
    }

    const rect = ref.current.getBoundingClientRect()
    const near =
      globalX >= rect.left - 100 &&
      globalX <= rect.right + 100 &&
      globalY >= rect.top - 100 &&
      globalY <= rect.bottom + 100

    setActive(near)

    if (near) {
      localX.set(globalX - rect.left)
      localY.set(globalY - rect.top)
    } else {
      localX.set(-radius)
      localY.set(-radius)
    }
  }, [globalX, globalY, isWithinRange, radius])

  return { localX, localY, active }
}

export function CursorCardsContainer({ children, proximityRange = 400 }) {
  const { wrapperRef, mouseState } = useMousePosition(proximityRange)

  return (
    <div ref={wrapperRef} className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {React.Children.map(children, (child, index) =>
        React.isValidElement(child)
          ? React.cloneElement(child, {
              globalX: mouseState.x,
              globalY: mouseState.y,
              isWithinRange: mouseState.isWithinRange,
              delay: index * 0.1, // stagger animation
            })
          : child
      )}
    </div>
  )
}

export function CursorCard({
  children,
  radius = 200,
  glowColor = "#FFFFFF10",
  glowOpacity = 0.8,
  primary = "#93C5FD",
  secondary = "#2563EB",
  border = "#FBCFE8",
  globalX = 0,
  globalY = 0,
  isWithinRange = false,
  delay = 0,
}) {
  const cardRef = useRef(null)
  const { localX, localY, active } = useCardActivation(
    cardRef,
    globalX,
    globalY,
    isWithinRange,
    radius
  )

  const gradientBg = useMotionTemplate`
    radial-gradient(${radius}px circle at ${localX}px ${localY}px,
    ${primary}, ${secondary}, ${border} 100%)
  `
  const glowBg = useMotionTemplate`
    radial-gradient(${radius}px circle at ${localX}px ${localY}px, 
    ${glowColor}, transparent 100%)
  `

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Card
        ref={cardRef}
        className="relative overflow-hidden rounded-xl shadow-lg"
      >
        {/* Gradient border effect */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{ background: gradientBg }}
        />
        {/* Card content background */}
        <div className="absolute inset-px rounded-xl bg-white dark:bg-neutral-950" />
        {/* Glow overlay */}
        <motion.div
          className={`pointer-events-none absolute inset-px rounded-xl transition-opacity duration-300 ${
            active ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background: glowBg,
            opacity: active ? glowOpacity : 0,
          }}
        />
        {/* Actual card content */}
        <div className="relative z-10 p-6">{children}</div>
      </Card>
    </motion.div>
  )
}
