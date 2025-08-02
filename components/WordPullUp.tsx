"use client"

import { motion } from "framer-motion"

interface WordPullUpProps {
  words: string
  className?: string
}

export default function WordPullUp({ words, className = "" }: WordPullUpProps) {
  const wordsArray = words.split(" ")

  return (
    <div className={className}>
      {wordsArray.map((word, index) => (
        <motion.span
          key={index}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: index * 0.1,
            duration: 0.8,
            ease: "easeOut",
            type: "spring",
            stiffness: 100,
            damping: 15
          }}
          className="inline-block mr-3"
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}
