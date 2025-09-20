
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import trainImage1 from "@assets/WhatsApp Image 2025-04-08 at 20.26.43_f7237d5c_1758350052199.jpg";
import trainImage2 from "@assets/WhatsApp Image 2025-04-08 at 20.26.50_24f7e14f_1758350052199.jpg";
import happyMoments1 from "@assets/WhatsApp Image 2025-04-08 at 20.26.57_47cd5b54_1758350052199.jpg";
import happyMoments2 from "@assets/WhatsApp Image 2025-04-08 at 20.26.57_682ae6be_1758350052200.jpg";
import streetAdventure from "@assets/WhatsApp Image 2025-04-08 at 20.26.57_e45309b3_1758350052200.jpg";
import festivalImage from "@assets/WhatsApp Image 2025-03-27 at 22.12.46_171e386a_1758350052197.jpg";

export default function PhotoGallery() {
  const photos = [
    {
      src: trainImage1,
      caption: "Train adventures together 🚂",
      description: "Beautiful moments during our train journey",
    },
    {
      src: trainImage2,
      caption: "Always watching you 🛤️",
      description: "Comfortable moments in the train",
    },
    {
      src: happyMoments1,
      caption: "Always smiling together 😊",
      description: "Happy moments that we cherish",
    },
    {
      src: happyMoments2,
      caption: "Arre face kaha gya 🤯",
      description: "Our confident poses together",
    },
    {
      src: streetAdventure,
      caption: "Market adventures 🛍️",
      description: "Fun times exploring markets and streets",
    },
    {
      src: festivalImage,
      caption: "Festival celebrations 🎊",
      description: "Special occasions and celebrations",
    },
  ];

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      data-testid="photo-gallery"
    >
      {photos.map((photo, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="photo-hover"
        >
          <Card className="bg-card rounded-2xl shadow-lg overflow-hidden">
            <CardContent className="p-4">
              <div className="relative overflow-hidden rounded-xl mb-3">
                <img
                  src={photo.src}
                  alt={photo.description}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                  data-testid={`photo-${index}`}
                />
              </div>
              <p className="text-sm text-muted-foreground text-center font-medium">
                {photo.caption}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
