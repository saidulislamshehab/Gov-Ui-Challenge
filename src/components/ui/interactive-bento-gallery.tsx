"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export interface MediaItemType {
  id: number;
  type: "image" | "video" | string;
  title: string;
  desc: string;
  url: string;
  hoverUrl?: string;
  span: string;
}

const MediaItem = ({
  item,
  className,
  onClick,
}: {
  item: MediaItemType;
  className?: string;
  onClick?: () => void;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsInView(entry.isIntersecting));
      },
      { root: null, rootMargin: "50px", threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  useEffect(() => {
    let mounted = true;
    const node = videoRef.current;
    if (!node) return;

    const handleVideoPlay = async () => {
      if (!isInView || !mounted) return;
      try {
        if (node.readyState >= 3) {
          setIsBuffering(false);
          await node.play();
        } else {
          setIsBuffering(true);
          await new Promise((resolve) => {
            node.oncanplay = resolve;
          });
          if (mounted) {
            setIsBuffering(false);
            await node.play();
          }
        }
      } catch (error) {
        console.warn("Video playback failed:", error);
      }
    };

    if (isInView) {
      handleVideoPlay();
    } else {
      node.pause();
    }

    return () => {
      mounted = false;
      node.pause();
    };
  }, [isInView]);

  if (item.type === "video") {
    return (
      <div className={`${className ?? ""} relative overflow-hidden`}>
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          onClick={onClick}
          playsInline
          muted
          loop
          preload="auto"
          style={{
            opacity: isBuffering ? 0.8 : 1,
            transition: "opacity 0.2s",
            transform: "translateZ(0)",
            willChange: "transform",
          }}
        >
          <source src={item.url} type="video/mp4" />
        </video>
        {isBuffering && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`${className ?? ""} relative overflow-hidden`}>
      <img
        src={item.url}
        alt={item.title}
        className="w-full h-full object-cover cursor-pointer select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        onClick={onClick}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      {item.hoverUrl && (
        <img
          src={item.hoverUrl}
          alt={item.title}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover cursor-pointer select-none opacity-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          onClick={onClick}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      )}
    </div>
  );
};

interface GalleryModalProps {
  selectedItem: MediaItemType;
  isOpen: boolean;
  onClose: () => void;
  setSelectedItem: (item: MediaItemType | null) => void;
  mediaItems: MediaItemType[];
}

const GalleryModal = ({
  selectedItem,
  isOpen,
  onClose,
  setSelectedItem,
  mediaItems,
}: GalleryModalProps) => {
  const [dockPosition, setDockPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Main Modal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xl p-4 sm:p-6"
        onClick={onClose}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedItem.id}
            className="relative w-full max-w-4xl max-h-[78vh] aspect-[16/10] rounded-[28px] overflow-hidden shadow-2xl"
            initial={{ y: 20, scale: 0.96, opacity: 0 }}
            animate={{
              y: 0,
              scale: 1,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 420,
                damping: 32,
                mass: 0.6,
              },
            }}
            exit={{
              y: 16,
              scale: 0.96,
              opacity: 0,
              transition: { duration: 0.15 },
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <MediaItem
              item={selectedItem}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Close Button */}
        <motion.button
          type="button"
          aria-label="Close gallery preview"
          className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center backdrop-blur-md border-0 cursor-pointer"
          onClick={onClose}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          <X className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Draggable Dock */}
      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.1}
        initial={false}
        animate={{ x: dockPosition.x, y: dockPosition.y }}
        onDragEnd={(_, info) => {
          setDockPosition((prev) => ({
            x: prev.x + info.offset.x,
            y: prev.y + info.offset.y,
          }));
        }}
        className="fixed z-[60] left-1/2 bottom-4 sm:bottom-5 -translate-x-1/2 touch-none max-w-[calc(100vw-2rem)]"
      >
        <div className="relative rounded-full bg-white/15 backdrop-blur-xl shadow-2xl cursor-grab active:cursor-grabbing px-3 py-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center -space-x-2">
            {mediaItems.map((item, index) => (
              <motion.div
                key={item.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedItem(item);
                }}
                style={{
                  zIndex:
                    selectedItem.id === item.id
                      ? 30
                      : mediaItems.length - index,
                }}
                className="relative w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0 rounded-[12px] overflow-hidden cursor-pointer hover:z-20"
                initial={{ rotate: index % 2 === 0 ? -12 : 12 }}
                animate={{
                  scale: selectedItem.id === item.id ? 1.22 : 1,
                  rotate:
                    selectedItem.id === item.id
                      ? 0
                      : index % 2 === 0
                        ? -12
                        : 12,
                  y: selectedItem.id === item.id ? -8 : 0,
                }}
                whileHover={{
                  scale: 1.3,
                  rotate: 0,
                  y: -10,
                  transition: { type: "spring", stiffness: 400, damping: 25 },
                }}
              >
                <MediaItem item={item} className="w-full h-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export interface InteractiveBentoGalleryProps {
  mediaItems: MediaItemType[];
  title?: string;
  description?: string;
}

const InteractiveBentoGallery: React.FC<InteractiveBentoGalleryProps> = ({
  mediaItems,
  title,
  description,
}) => {
  const [selectedItem, setSelectedItem] = useState<MediaItemType | null>(null);
  const [items, setItems] = useState(mediaItems);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="w-full">
      {(title || description) && (
        <div className="mb-8 text-center">
          {title && (
            <motion.h2
              className="font-heading text-[28px] sm:text-[36px] md:text-[42px] font-bold tracking-[-0.03em] text-[#18260d] m-0"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              {title}
            </motion.h2>
          )}
          {description && (
            <motion.p
              className="mt-2 text-sm sm:text-base text-[#525252] m-0"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              {description}
            </motion.p>
          )}
        </div>
      )}

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 grid-flow-dense gap-3.5 auto-rows-[110px] sm:auto-rows-[120px] md:auto-rows-[140px]"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.06 },
          },
        }}
      >
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            layout
            className={`group relative overflow-hidden rounded-[24px] cursor-grab active:cursor-grabbing ${item.span}`}
            onClick={() => !isDragging && setSelectedItem(item)}
            variants={{
              hidden: { y: 32, scale: 0.94, opacity: 0 },
              visible: {
                y: 0,
                scale: 1,
                opacity: 1,
                transition: {
                  type: "spring",
                  stiffness: 350,
                  damping: 26,
                  delay: index * 0.04,
                },
              },
            }}
            whileHover={{ scale: 1.015 }}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.45}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={(_, info) => {
              setIsDragging(false);
              const moveDistance = info.offset.x + info.offset.y;
              if (Math.abs(moveDistance) > 60) {
                const newItems = [...items];
                const draggedItem = newItems[index];
                const targetIndex =
                  moveDistance > 0
                    ? Math.min(index + 1, items.length - 1)
                    : Math.max(index - 1, 0);
                newItems.splice(index, 1);
                newItems.splice(targetIndex, 0, draggedItem);
                setItems(newItems);
              }
            }}
          >
            <MediaItem
              item={item}
              className="w-full h-full object-cover"
              onClick={() => !isDragging && setSelectedItem(item)}
            />
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedItem && (
          <GalleryModal
            selectedItem={selectedItem}
            isOpen={true}
            onClose={() => setSelectedItem(null)}
            setSelectedItem={setSelectedItem}
            mediaItems={items}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveBentoGallery;
