import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import CountdownTimer from "./CountdownTimer";
import PhotoGallery from "./PhotoGallery";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface BirthdaySlidesProps {
  currentSlide: number;
  nextSlide: () => void;
  restartJourney: () => void;
}

export default function BirthdaySlides({ currentSlide, nextSlide, restartJourney }: BirthdaySlidesProps) {
  const [countdownEnded, setCountdownEnded] = useState(false);

  const handleCountdownEnd = () => {
    setCountdownEnded(true);
  };

  const slideVariants = {
    enter: { x: "100%", opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 }
  };

  const transition = {
    type: "spring",
    stiffness: 300,
    damping: 30
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  };

  const slides = [
    // Slide 1: Welcome/Title
    <div className="flex items-center justify-center p-4 h-screen" data-testid="slide-welcome">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        <motion.h1 
          className="font-script text-6xl md:text-8xl text-primary heart-beat" 
          custom={0}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          data-testid="title-happy-birthday"
        >
          Happy Birthday
        </motion.h1>
        <motion.h2 
          className="font-script text-4xl md:text-6xl text-secondary" 
          custom={1}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          data-testid="title-dear-sister"
        >
          Dear Sister! 🌸
        </motion.h2>
        <motion.div 
          className="space-y-4" 
          custom={2}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <p className="text-xl md:text-2xl text-muted-foreground">
            A special journey through our beautiful memories
          </p>
          <div className="flex justify-center space-x-8 text-4xl">
            <motion.span className="bounce" style={{ animationDelay: "0.2s" }}>🎂</motion.span>
            <motion.span className="bounce" style={{ animationDelay: "0.4s" }}>🎉</motion.span>
            <motion.span className="bounce" style={{ animationDelay: "0.6s" }}>💝</motion.span>
            <motion.span className="bounce" style={{ animationDelay: "0.8s" }}>🌟</motion.span>
          </div>
        </motion.div>
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Button 
            className="bg-primary hover:bg-primary/80 text-primary-foreground px-8 py-4 rounded-full text-lg font-medium transition-all hover:scale-105" 
            onClick={nextSlide}
            data-testid="button-start-journey"
          >
            Start Our Journey ✨
          </Button>
        </motion.div>
      </div>
    </div>,

    // Slide 2: Birthday Countdown
    <div className="flex items-center justify-center p-4 h-screen" data-testid="slide-countdown">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        <motion.h2 
          className="font-script text-5xl md:text-7xl text-primary" 
          custom={0}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          data-testid="title-special-day"
        >
          Today is Your Special Day! 🎂
        </motion.h2>
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Card className="bg-card/80 backdrop-blur-sm shadow-2xl">
            <CardContent className="p-8">
              <CountdownTimer onCountdownEnd={handleCountdownEnd} />
              <p className="mt-6 text-lg md:text-xl text-foreground">
                {countdownEnded ? "🎉 IT'S YOUR BIRTHDAY! 🎉" : "of celebration and joy! 🎉"}
              </p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Button 
            className={`px-8 py-4 rounded-full text-lg font-medium transition-all ${
              countdownEnded 
                ? "bg-secondary hover:bg-secondary/80 text-secondary-foreground hover:scale-105 cursor-pointer" 
                : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
            }`}
            onClick={countdownEnded ? nextSlide : undefined}
            disabled={!countdownEnded}
            data-testid="button-continue"
          >
            {countdownEnded ? "Continue →" : "Wait for the countdown... ⏰"}
          </Button>
          {!countdownEnded && (
            <p className="text-sm text-muted-foreground mt-4">
              The journey continues when your birthday arrives! 🎂
            </p>
          )}
        </motion.div>
      </div>
    </div>,

    // Slide 3: Memory Gallery
    <div className="flex items-center justify-center p-4 h-screen overflow-y-auto" data-testid="slide-gallery">
      <div className="text-center space-y-8 max-w-6xl mx-auto">
        <motion.h2 
          className="font-script text-5xl md:text-6xl text-primary" 
          custom={0}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          data-testid="title-memories"
        >
          Our Beautiful Memories 📸
        </motion.h2>
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <PhotoGallery />
        </motion.div>
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Button 
            className="bg-accent hover:bg-accent/80 text-accent-foreground px-8 py-4 rounded-full text-lg font-medium transition-all hover:scale-105" 
            onClick={nextSlide}
            data-testid="button-continue-story"
          >
            Continue the Story →
          </Button>
        </motion.div>
      </div>
    </div>,

    // Slide 4: Heartfelt Message
    <div className="flex items-center justify-center p-4 h-screen" data-testid="slide-message">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        <motion.h2 
          className="font-script text-5xl md:text-6xl text-primary" 
          custom={0}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          data-testid="title-heart-message"
        >
          A Message from the Heart 💝
        </motion.h2>
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Card className="bg-card/90 backdrop-blur-sm shadow-2xl">
            <CardContent className="p-8 md:p-12">
              <p className="text-lg md:text-xl leading-relaxed text-foreground mb-6">
                Dear sister, you've been more than just a cousin to me. You've been my partner in crime, 
                my travel buddy, my confidante, and my dearest friend. 🌟
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-foreground mb-6">
                From our train journeys to street adventures, from festival celebrations to quiet moments, 
                every memory with you is a treasure that I hold close to my heart. 💎
              </p>
              <p className="text-xl md:text-2xl font-medium text-primary">
                On your special day, I wish you endless happiness, boundless love, 
                and all the dreams your heart desires! 🌈✨
              </p>
              <div className="mt-8 flex justify-center space-x-4 text-3xl">
                <motion.span className="heart-beat">❤️</motion.span>
                <motion.span className="heart-beat" style={{ animationDelay: "0.2s" }}>💖</motion.span>
                <motion.span className="heart-beat" style={{ animationDelay: "0.4s" }}>💕</motion.span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Button 
            className="bg-primary hover:bg-primary/80 text-primary-foreground px-8 py-4 rounded-full text-lg font-medium transition-all hover:scale-105" 
            onClick={nextSlide}
            data-testid="button-one-more-surprise"
          >
            One More Surprise →
          </Button>
        </motion.div>
      </div>
    </div>,

    // Slide 5: Wishes & Quotes
    <div className="flex items-center justify-center p-4 h-screen overflow-y-auto" data-testid="slide-wishes">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        <motion.h2 
          className="font-script text-5xl md:text-6xl text-secondary" 
          custom={0}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          data-testid="title-birthday-wishes"
        >
          Birthday Wishes for You 🌸
        </motion.h2>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6" 
          custom={1}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border border-primary/20">
            <CardContent className="p-6">
              <div className="text-4xl mb-4">🎂</div>
              <h3 className="font-medium text-lg mb-2 text-primary">May Your Day Be</h3>
              <p className="text-muted-foreground">
                Filled with laughter, surrounded by love, and blessed with everything that makes you smile!
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border border-secondary/20">
            <CardContent className="p-6">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="font-medium text-lg mb-2 text-secondary">May Your Year Be</h3>
              <p className="text-muted-foreground">
                Full of new adventures, amazing opportunities, and beautiful moments to cherish forever!
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border border-accent/20">
            <CardContent className="p-6">
              <div className="text-4xl mb-4">💝</div>
              <h3 className="font-medium text-lg mb-2 text-accent-foreground">May Your Dreams</h3>
              <p className="text-muted-foreground">
                Come true one by one, bringing you closer to all the happiness you deserve!
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border border-muted/20">
            <CardContent className="p-6">
              <div className="text-4xl mb-4">🌈</div>
              <h3 className="font-medium text-lg mb-2 text-foreground">May Your Life Be</h3>
              <p className="text-muted-foreground">
                A beautiful rainbow of experiences, love, and joy that shines brighter each day!
              </p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Button 
            className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-8 py-4 rounded-full text-lg font-medium transition-all hover:scale-105" 
            onClick={nextSlide}
            data-testid="button-final-surprise"
          >
            Final Surprise! →
          </Button>
        </motion.div>
      </div>
    </div>,

    // Slide 6: Final Celebration
    <div className="flex items-center justify-center p-4 h-screen" data-testid="slide-celebration">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        <motion.div 
          className="space-y-6" 
          custom={0}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <h2 className="font-script text-6xl md:text-8xl text-primary animate-pulse" data-testid="title-surprise">
            🎉 SURPRISE! 🎉
          </h2>
          <h3 className="font-script text-4xl md:text-5xl text-secondary">
            Happy Birthday Again! 
          </h3>
          <div className="text-6xl space-x-4 bounce">
            🎂🎈🎊🎁🌟
          </div>
        </motion.div>
        
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Card className="bg-card/90 backdrop-blur-sm shadow-2xl">
            <CardContent className="p-8">
              <p className="text-xl md:text-2xl text-foreground font-medium mb-6">
                Thank you for being the most amazing cousin sister ever! 
              </p>
              <p className="text-lg md:text-xl text-muted-foreground mb-6">
                Here's to another year of adventures, laughter, and beautiful memories together! 
              </p>
              <div className="font-script text-3xl md:text-4xl text-primary">
                With all my love and best wishes ❤️
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div 
          className="space-y-4" 
          custom={2}
          initial="hidden"
          animate="visible"
          variants={contentVariants}
        >
          <Button 
            className="bg-gradient-to-r from-primary to-secondary hover:scale-105 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg" 
            onClick={restartJourney}
            data-testid="button-restart-journey"
          >
            🔄 Restart the Journey
          </Button>
          <p className="text-sm text-muted-foreground">
            Relive our beautiful memories anytime! 💫
          </p>
        </motion.div>
      </div>
    </div>
  ];

  return (
    <div className="relative w-full h-screen">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transition}
          className="absolute inset-0"
        >
          {slides[currentSlide]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
