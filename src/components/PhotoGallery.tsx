/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GalleryItem } from "../types";
import { Camera, Calendar, ZoomIn, X, ChevronRight, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PhotoGalleryProps {
  gallery: GalleryItem[];
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ gallery }) => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { key: "all", label: "الكل" },
    { key: "projects", label: "المشاريع" },
    { key: "maintenance", label: "أعمال الصيانة" },
    { key: "installations", label: "تأسيس وتركيبات" },
    { key: "events", label: "ملتقيات ومؤتمرات" },
  ];

  const filtered = activeTab === "all"
    ? gallery
    : gallery.filter((item) => item.category === activeTab);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  return (
    <section className="py-16 px-4 bg-slate-950/80 border-b border-indigo-950" id="gallery">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-500/30 px-3 py-1.5 rounded-full text-indigo-400 text-sm mb-4">
            <Camera className="w-4 h-4" />
            <span>التوثيق الصوري للمنشآت والعمليات</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            معرض الصور الفوتوغرافية والميدانية
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            لقطات موثقة جيوغرافياً لحالة ترتيب الكابلات، تركيبات أجهزة البث اللاسلكي، واللقطات التوضيحية لجميع أعمال السيرفرات وغرف ومراكز البيانات.
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-4 no-scrollbar justify-start md:justify-center" id="gallery-filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold cursor-pointer transition-all ${
                activeTab === cat.key
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-650/20"
                  : "bg-slate-800 hover:bg-slate-755 text-slate-300"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          id="gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative h-64 rounded-2xl overflow-hidden bg-slate-900 border border-slate-850 cursor-pointer shadow-md hover:border-indigo-505/30 transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Cover Overlay details on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end text-right">
                  <span className="flex items-center gap-1 font-mono text-[9px] text-cyan-400 mb-1.5">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <h4 className="text-white text-xs md:text-sm font-bold truncate">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="text-[10px] md:text-xs text-slate-350 line-clamp-1 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                  <ZoomIn className="absolute top-4 left-4 w-5 h-5 text-indigo-400 bg-slate-900/80 p-1 rounded-full border border-slate-850 cursor-pointer" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500 bg-slate-900/20 rounded-2xl border border-slate-850">
            لا توجد صور فوتوغرافية تحت هذا التصنيف بعد.
          </div>
        )}

        {/* Fullscreen Lightbox Carousel */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div
              className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 select-none"
              onClick={() => setLightboxIndex(null)}
              id="gallery-lightbox"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Slider Controls */}
              <button
                onClick={handlePrev}
                className="absolute right-4 p-3 rounded-full bg-slate-900/50 hover:bg-slate-905 border border-slate-800 text-slate-300 hover:text-white cursor-pointer z-50 touch-manipulation"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <button
                onClick={handleNext}
                className="absolute left-4 p-3 rounded-full bg-slate-900/50 hover:bg-slate-905 border border-slate-800 text-slate-300 hover:text-white cursor-pointer z-50 touch-manipulation"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Slide */}
              <div
                className="max-w-4xl w-full flex flex-col items-center justify-center space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="max-h-[70vh] rounded-2xl overflow-hidden border border-slate-850 bg-slate-950">
                  <img
                    src={filtered[lightboxIndex].image}
                    alt={filtered[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-auto max-w-full object-contain pointer-events-none"
                  />
                </div>

                <div className="text-center space-y-1">
                  <span className="text-[10px] md:text-xs font-mono text-cyan-400">
                    {filtered[lightboxIndex].date} · {filtered[lightboxIndex].category}
                  </span>
                  <h3 className="text-md md:text-lg font-bold text-white leading-normal">
                    {filtered[lightboxIndex].title}
                  </h3>
                  {filtered[lightboxIndex].description && (
                    <p className="text-xs md:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed">
                      {filtered[lightboxIndex].description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
