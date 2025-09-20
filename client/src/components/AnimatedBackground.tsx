import { motion } from "framer-motion";

export default function AnimatedBackground() {
  const balloons = [
    { emoji: "🎈", top: "20%", left: "10%", size: "text-6xl", delay: 0 },
    { emoji: "🎈", top: "32%", right: "20%", size: "text-5xl", delay: -2 },
    { emoji: "🎈", top: "64%", left: "25%", size: "text-4xl", delay: -4 }
  ];

  const sparkles = [
    { top: "16%", left: "33%", size: "text-2xl", delay: 0 },
    { top: "48%", right: "25%", size: "text-xl", delay: 1 },
    { top: "80%", left: "50%", size: "text-2xl", delay: 2 },
    { top: "96%", right: "33%", size: "text-xl", delay: 3 }
  ];

  const confetti = [
    { left: "10%", color: "bg-pink-400", delay: 0 },
    { left: "32%", color: "bg-purple-400", delay: 0.5 },
    { left: "64%", color: "bg-yellow-400", delay: 1 },
    { left: "96%", color: "bg-blue-400", delay: 1.5 }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Balloons */}
      {balloons.map((balloon, index) => (
        <motion.div
          key={`balloon-${index}`}
          className={`balloon absolute ${balloon.size}`}
          style={{
            top: balloon.top,
            left: balloon.left,
            right: balloon.right,
            animationDelay: `${balloon.delay}s`
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [-2, 2, -2]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: balloon.delay
          }}
        >
          {balloon.emoji}
        </motion.div>
      ))}

      {/* Sparkles */}
      {sparkles.map((sparkle, index) => (
        <motion.div
          key={`sparkle-${index}`}
          className={`sparkle absolute ${sparkle.size} text-yellow-400`}
          style={{
            top: sparkle.top,
            left: sparkle.left,
            right: sparkle.right
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            delay: sparkle.delay
          }}
        >
          ✨
        </motion.div>
      ))}

      {/* Confetti */}
      {confetti.map((piece, index) => (
        <motion.div
          key={`confetti-${index}`}
          className={`confetti absolute w-2 h-2 ${piece.color} rounded`}
          style={{
            top: "-10px",
            left: piece.left
          }}
          animate={{
            y: ["0vh", "100vh"],
            rotate: [0, 720],
            opacity: [1, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
            delay: piece.delay
          }}
        />
      ))}
    </div>
  );
}
