"use client"

interface AnimatedTitleProps {
  words: Array<{ text: string; color: string }>
}

export default function AnimatedTitle({ words }: AnimatedTitleProps) {
  return (
    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 text-balance">
      {words.map((word, index) => (
        <span key={index} style={{ color: word.color }} className="inline-block mr-2">
          {word.text}
        </span>
      ))}
    </h1>
  )
}
