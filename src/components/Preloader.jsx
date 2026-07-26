import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const NAME = 'DEEPAK'
const DURATION = 3000

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      const clear = setTimeout(onComplete, 600)
      return () => clearTimeout(clear)
    }, DURATION)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          aria-hidden="true"
        >
          <div className="flex gap-1 sm:gap-2 font-display text-3xl sm:text-5xl tracking-tight2 text-text-primary">
            {NAME.split('').map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <div className="mt-6 h-px w-40 sm:w-56 bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-accent"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: DURATION / 1000 - 0.3, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
