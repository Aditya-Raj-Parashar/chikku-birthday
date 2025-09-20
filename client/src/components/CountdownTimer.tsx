import { useState, useEffect } from "react";

interface CountdownTimerProps {
  onCountdownEnd?: () => void;
}

export default function CountdownTimer({ onCountdownEnd }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0); // Set to midnight tomorrow
      
      const distance = tomorrow.getTime() - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        // Birthday is here!
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        if (onCountdownEnd) {
          onCountdownEnd();
        }
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="grid grid-cols-4 gap-4 text-center" data-testid="countdown-timer">
      <div className="space-y-2">
        <div className="text-3xl md:text-5xl font-bold text-accent" data-testid="countdown-days">
          {formatNumber(timeLeft.days)}
        </div>
        <div className="text-sm md:text-base text-muted-foreground">Days</div>
      </div>
      <div className="space-y-2">
        <div className="text-3xl md:text-5xl font-bold text-accent" data-testid="countdown-hours">
          {formatNumber(timeLeft.hours)}
        </div>
        <div className="text-sm md:text-base text-muted-foreground">Hours</div>
      </div>
      <div className="space-y-2">
        <div className="text-3xl md:text-5xl font-bold text-accent" data-testid="countdown-minutes">
          {formatNumber(timeLeft.minutes)}
        </div>
        <div className="text-sm md:text-base text-muted-foreground">Minutes</div>
      </div>
      <div className="space-y-2">
        <div className="text-3xl md:text-5xl font-bold text-accent" data-testid="countdown-seconds">
          {formatNumber(timeLeft.seconds)}
        </div>
        <div className="text-sm md:text-base text-muted-foreground">Seconds</div>
      </div>
    </div>
  );
}
