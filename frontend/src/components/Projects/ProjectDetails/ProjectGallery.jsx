
import React, { useMemo, useState, useEffect } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaImage,
} from "react-icons/fa";


const ProjectGallery = ({ project }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const images = useMemo(() => {
    const allImages = [
      project?.image_url,
      ...(Array.isArray(project?.images)
        ? project.images
            .slice()
            .sort(
              (a, b) =>
                Number(a.sort_order ?? 0) -
                Number(b.sort_order ?? 0)
            )
            .map((image) => image.image_url)
        : []),
    ];

    return [...new Set(allImages.filter(Boolean))];
  }, [project]);

  useEffect(() => {
    setActiveIndex(0);
    setIsExpanded(false);
  }, [project?.id]);

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  if (images.length === 0) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-[#1F2937] dark:text-slate-500">
        <div className="text-center">
          <FaImage className="mx-auto text-4xl" />
          <p className="mt-3 text-sm">No project images available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">
      {/* Main Image */}
      <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#1F2937]">
        <div className="aspect-video">
          <img
            src={images[activeIndex]}
            alt={`${project.title} preview ${activeIndex + 1}`}
            className="h-full w-full object-contain"
          />
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition hover:bg-white dark:bg-slate-900/90 dark:text-white dark:hover:bg-slate-800"
            >
              <FaChevronLeft />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition hover:bg-white dark:bg-slate-900/90 dark:text-white dark:hover:bg-slate-800"
            >
              <FaChevronRight />
            </button>
          </>
        )}

        <div className="absolute bottom-3 right-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-semibold text-white">
          {activeIndex + 1} / {images.length}
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-label="Expand image"
          className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition hover:bg-white dark:bg-slate-900/90 dark:text-white"
        >
          <FaExpand />
        </button>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5 md:grid-cols-4 lg:grid-cols-5">
          {images.map((image, index) => (
            <button
              key={`${project.id}-${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={activeIndex === index}
              className={`aspect-video overflow-hidden rounded-xl border-2 bg-slate-100 transition dark:bg-[#1F2937] ${
                activeIndex === index
                  ? "border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/20"
                  : "border-slate-200 opacity-75 hover:opacity-100 dark:border-white/10"
              }`}
            >
              <img
                src={image}
                alt={`${project.title} thumbnail ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Expanded Image */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setIsExpanded(false)}
        >
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            aria-label="Close expanded image"
            className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl text-white hover:bg-white/25"
          >
            ×
          </button>

          <img
            src={images[activeIndex]}
            alt={`${project.title} expanded preview`}
            className="max-h-[85vh] max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goToPrevious();
                }}
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goToNext();
                }}
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectGallery;
