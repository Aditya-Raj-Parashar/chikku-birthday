import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import BirthdaySlides from "@/components/BirthdaySlides";
import AnimatedBackground from "@/components/AnimatedBackground";
import MusicPlayer from "@/components/MusicPlayer";
import NavigationDots from "@/components/NavigationDots";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 6;

  useEffect(() => {
    document.title = "Happy Birthday Sister! 🌸";
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
  };

  const restartJourney = () => {
    setCurrentSlide(0);
  };

  return (
    <div className="min-h-screen relative overflow-hidden" data-testid="birthday-website">
      <AnimatedBackground />
      <MusicPlayer />
      <NavigationDots 
        currentSlide={currentSlide} 
        totalSlides={totalSlides} 
        onSlideChange={goToSlide} 
      />
      <BirthdaySlides 
        currentSlide={currentSlide}
        nextSlide={nextSlide}
        restartJourney={restartJourney}
      />
    </div>
  );
}
