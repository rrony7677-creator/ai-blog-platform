"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PenSquare, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    title: "Write smarter, not harder",
    subtitle: "Let AI help you craft the perfect travel story.",
  },
  {
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
    title: "Discover hidden destinations",
    subtitle: "Explore travel stories curated just for you.",
  },
  {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    title: "Share your journey with the world",
    subtitle: "Join a community of passionate travel writers.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  function goToSlide(index: number) {
    setCurrent(index);
  }

  function goPrev() {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }

  function goNext() {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }

  return (
    <section className="relative h-[65vh] min-h-[500px] overflow-hidden">
      {/* Background slides */}
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <Sparkles size={16} />
              AI-Powered Blogging
            </span>

            <h1
              key={current}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fadeIn"
            >
              {SLIDES[current].title}
            </h1>

            <p className="text-lg text-white/90 mb-8 max-w-xl">
              {SLIDES[current].subtitle}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/blogs"
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition"
              >
                Explore Blogs
              </Link>
              <Link
                href="/blogs/add"
                className="flex items-center gap-2 border border-white/40 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-medium hover:bg-white/20 transition"
              >
                <PenSquare size={18} />
                Start Writing
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slider arrows */}
      <button
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition"
        aria-label="Previous slide"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition"
        aria-label="Next slide"
      >
        <ChevronRight size={22} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === current ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}