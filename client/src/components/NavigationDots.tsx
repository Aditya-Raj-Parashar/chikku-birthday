import { motion } from "framer-motion";

interface NavigationDotsProps {
  currentSlide: number;
  totalSlides: number;
  onSlideChange: (slideIndex: number) => void;
}

export default function NavigationDots({ currentSlide, totalSlides, onSlideChange }: NavigationDotsProps) {
  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 space-y-3">
      {Array.from({ length: totalSlides }, (_, index) => (
        <motion.button
          key={index}
          className="w-3 h-3 rounded-full cursor-pointer transition-all hover:scale-125"
          style={{
            backgroundColor: index === currentSlide ? "var(--primary)" : "rgba(255,255,255,0.5)"
          }}
          whileHover={{ scale: 1.25 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            scale: index === currentSlide ? 1.5 : 1,
            backgroundColor: index === currentSlide ? "var(--primary)" : "rgba(255,255,255,0.5)"
          }}
          onClick={() => onSlideChange(index)}
          data-testid={`nav-dot-${index}`}
        />
      ))}
    </div>
  );
}
