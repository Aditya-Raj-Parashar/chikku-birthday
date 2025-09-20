import { useState } from "react";
import { Music, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
    // TODO: Implement actual audio functionality when audio files are available
  };

  return (
    <div className="fixed top-4 right-4 z-50 music-player rounded-full p-3">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleMusic}
        className="text-white hover:text-accent transition-colors"
        data-testid="button-music-toggle"
      >
        {isPlaying ? (
          <Pause className="h-5 w-5" />
        ) : (
          <Music className="h-5 w-5" />
        )}
      </Button>
    </div>
  );
}
