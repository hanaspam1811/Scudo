"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";

interface MediaItem {
  type: "image" | "video";
  url: string;
}

interface Service {
  title: string;
  fullDesc: string;
  media: MediaItem[];
}

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
}

export default function ServiceModal({ service, onClose }: ServiceModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextMedia = useCallback(() => {
    if (service && currentIndex < service.media.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [service, currentIndex]);

  const prevMedia = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [service]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!service) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prevMedia();
      if (e.key === "ArrowRight") nextMedia();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [service, onClose, prevMedia, nextMedia]);

  if (!service) return null;

  const currentMedia = service.media[currentIndex];

  return (
    <div
      className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-card rounded-2xl p-5 border border-primary/30 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-primary hover:text-white transition-colors z-20"
        >
          <X size={32} />
        </button>

        {/* Gallery */}
        <div className="relative flex items-center justify-center mb-5">
          {/* Previous Button */}
          {service.media.length > 1 && (
            <button
              onClick={prevMedia}
              disabled={currentIndex === 0}
              className="absolute left-0 z-10 bg-black/70 text-primary border border-primary/50 p-3 rounded-full transition-all hover:bg-primary hover:text-black disabled:opacity-30"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Media Display */}
          <div className="w-full h-80 md:h-[500px] flex items-center justify-center bg-black/50 rounded-xl overflow-hidden">
            {currentMedia.type === "image" ? (
              <div className="relative w-full h-full">
                <Image
                  src={currentMedia.url}
                  alt={service.title}
                  fill
                  className="object-contain"
                />
              </div>
            ) : (
              <video
                key={currentMedia.url}
                controls
                muted
                className="max-w-full max-h-full rounded-lg"
              >
                <source src={currentMedia.url} type="video/mp4" />
              </video>
            )}
          </div>

          {/* Next Button */}
          {service.media.length > 1 && (
            <button
              onClick={nextMedia}
              disabled={currentIndex === service.media.length - 1}
              className="absolute right-0 z-10 bg-black/70 text-primary border border-primary/50 p-3 rounded-full transition-all hover:bg-primary hover:text-black disabled:opacity-30"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Thumbnails */}
        {service.media.length > 1 && (
          <div className="flex gap-3 justify-center flex-wrap mb-5">
            {service.media.map((media, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  index === currentIndex
                    ? "border-primary scale-105"
                    : "border-transparent hover:border-primary"
                }`}
              >
                {media.type === "image" ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={media.url}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full bg-card flex items-center justify-center text-primary">
                    <Play size={20} />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Counter */}
        <div className="text-center text-primary text-sm mb-4">
          {currentIndex + 1} / {service.media.length}
        </div>

        {/* Title & Description */}
        <h2 className="text-2xl font-bold text-primary text-center mb-3">
          {service.title}
        </h2>
        <p className="text-secondary-foreground text-center leading-relaxed">
          {service.fullDesc}
        </p>
      </div>
    </div>
  );
}
