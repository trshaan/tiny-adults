"use client"
import { motion } from "framer-motion"
import { useEffect } from "react"

export default function Intro({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#FF6B6B]"
      exit={{ scale: 20, opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: "backOut" }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
          className="text-8xl mb-4"
        >
          🎁
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-6xl font-black text-white"
        >
          <span>Tiny</span>
          <span className="text-[#FFE66D]"> Adults</span>
          <span className="text-[#FFE66D]">✦</span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-white text-xl font-bold mt-2"
        >
          gifts for little ones ✨
        </motion.p>
      </motion.div>
    </motion.div>
  )
}