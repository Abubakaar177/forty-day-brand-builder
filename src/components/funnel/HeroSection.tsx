import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

const HeroSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="section-container py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4 leading-tight">
          Become a Brand Owner in 40 Days
        </h1>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-outfit gold-text mb-6">
          Even Without a Product
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
          We help beginners launch their own perfume, beard oil, skincare, or health brands — 
          with packaging, store, design, and ads — all done-for-you.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative max-w-4xl mx-auto"
      >
        <div className="relative aspect-video rounded-2xl overflow-hidden glass-card">
          {!isPlaying ? (
            <div 
              className="absolute inset-0 flex items-center justify-center cursor-pointer group"
              onClick={() => setIsPlaying(true)}
            >
              <img
                src={`https://img.youtube.com/vi/nTqJnVJilK4/maxresdefault.jpg`}
                alt="Video thumbnail"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-background/40" />
              <div className="relative z-10 w-20 h-20 md:w-24 md:h-24 gold-button rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 md:w-10 md:h-10 ml-1" fill="currentColor" />
              </div>
            </div>
          ) : (
            <iframe
              src="https://www.youtube.com/embed/nTqJnVJilK4?autoplay=1"
              title="XYZ Brand Launch Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;