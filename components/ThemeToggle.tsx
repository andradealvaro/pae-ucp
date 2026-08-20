'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/lib/theme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Alternar tema"
      className="relative h-8 w-[52px] shrink-0 rounded-full border border-border"
    >
      <motion.div
        className="absolute inset-0 rounded-full overflow-hidden"
        animate={{
          background: isDark
            ? 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #1e293b 100%)'
            : 'linear-gradient(135deg, #bfe3fb 0%, #eaf6ff 55%, #fef3c7 100%)',
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <AnimatePresence>
          {isDark && (
            <>
              <motion.span
                key="star1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="absolute left-2 top-2 h-[2px] w-[2px] rounded-full bg-white"
              />
              <motion.span
                key="star2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                className="absolute left-4 top-4.5 h-[1.5px] w-[1.5px] rounded-full bg-white"
              />
            </>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="absolute top-1 left-1 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)]"
        animate={{ x: isDark ? 20 : 0 }}
        transition={{ type: 'spring', stiffness: 480, damping: 32 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ rotate: -100, opacity: 0, scale: 0.4 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 100, opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center"
            >
              <Moon className="h-3.5 w-3.5 text-indigo-600" fill="currentColor" strokeWidth={0} />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ rotate: 100, opacity: 0, scale: 0.4 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -100, opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center"
            >
              <Sun className="h-3.5 w-3.5 text-amber-500" strokeWidth={2.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </button>
  );
}
