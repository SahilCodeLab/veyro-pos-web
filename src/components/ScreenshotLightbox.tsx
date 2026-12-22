import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScreenshotItem } from '../config/site';

interface ScreenshotLightboxProps {
  items: ScreenshotItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const ScreenshotLightbox: React.FC<ScreenshotLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {activeIndex !== null && items[activeIndex] && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/75 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] p-2 text-[#0F172A] hover:bg-[#FF6B00] hover:text-white transition-colors"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col items-center">
              <img
                src={items[activeIndex].src}
                alt={items[activeIndex].title}
                className="max-h-[68vh] w-auto rounded-xl object-contain"
              />
              <div className="mt-4 text-center">
                <span className="inline-block rounded-full bg-[#FFF3EB] px-3 py-0.5 text-xs font-semibold text-[#FF6B00]">
                  {items[activeIndex].tag}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                  {items[activeIndex].title}
                </h3>
                <p className="mt-1 text-sm text-[#475569]">{items[activeIndex].caption}</p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#E2E8F0]/50"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <span className="text-xs text-[#475569]">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#E2E8F0]/50"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
