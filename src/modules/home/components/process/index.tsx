"use client"

import { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "@medusajs/icons";

// Type definitions based on Medusa Store API
interface ProductCategory {
  category_children: Record<string, any>;
  created_at: string;
  description?: string;
  handle: string;
  id: string;
  metadata?: Record<string, any>;
  name: string;
  parent_category?: string | null;
  parent_category_id?: string | null;
  rank?: number;
  updated_at: string;
}

interface CategoryResponse {
  product_categories: ProductCategory[];
  count: number;
  offset: number;
  limit: number;
}

const CategoryGrid: React.FC = () => {
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(6);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Update items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      const width = window.innerWidth;
      if (width < 640) setItemsPerView(2);
      else if (width < 768) setItemsPerView(3);
      else if (width < 1024) setItemsPerView(4);
      else if (width < 1280) setItemsPerView(5);
      else setItemsPerView(6);
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        
        // Replace with your Medusa backend URL
        const BACKEND_URL = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000";
        
        // Fetch categories from Medusa Store API
        const response = await fetch(`${BACKEND_URL}/store/product-categories`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY!
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch categories: ${response.statusText}`);
        }

        const {product_categories}: CategoryResponse = await response.json();
        setCategories(product_categories);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching categories:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const maxIndex = Math.max(0, categories.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  // Touch handling for mobile swipe
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      handleNext();
    }
    if (touchStart - touchEnd < -75) {
      handlePrev();
    }
  };

  if (loading) {
    return (
      <div className="pt-8 bg-[rgb(var(--color-background))]">
        <div className="content-container">
          <div className="py-2 px-4 sm:px-6">
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              <p className="mt-4 text-gray-600">Loading categories...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-8 bg-[rgb(var(--color-background))]">
        <div className="content-container">
          <div className="py-2 px-4 sm:px-6">
            <div className="text-center py-12">
              <p className="text-red-600">Error: {error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="pt-8 bg-[rgb(var(--color-background))]">
        <div className="content-container">
          <div className="py-2 px-4 sm:px-6">
            <div className="text-center py-12">
              <p className="text-gray-600">No categories available</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-8 bg-[rgb(var(--color-background))]">
      <div className="content-container">
        <div className="py-2 ">
          <div className="relative group">
            {/* Previous Button */}
            {currentIndex > 0 && (
              <button
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100 -ml-4"
                aria-label="Previous categories"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
            )}

            {/* Carousel Container */}
            <div 
              ref={carouselRef}
              className="overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex transition-transform duration-300 ease-in-out gap-4"
                style={{
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
                }}
              >
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="flex-shrink-0"
                    style={{ width: `calc(${100 / itemsPerView}% - ${(itemsPerView - 1) * 18 / itemsPerView}px)` }}
                  >
                    <div
                      className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm overflow-hidden cursor-pointer relative hover:shadow-md transition-shadow"
                      onClick={() => {
                        window.location.href = `/categories/${category.handle}`;
                      }}
                    >
                      <div className="aspect-square rounded-full overflow-hidden mx-auto bg-gray-200 flex items-center justify-center">
                        {category.metadata?.image_url ? (
                          <img
                            src={category.metadata.image_url as string}
                            alt={category.name}
                            className="h-full w-full object-cover object-top rounded-lg"
                          />
                        ) : (
                          <div className="text-4xl text-gray-400">📦</div>
                        )}
                      </div>
                      <div className="mt-3 text-center">
                        <h4 className="text-[rgb(var(--color-primary))] text-sm font-semibold">
                          {category.name}
                        </h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Button */}
            {currentIndex < maxIndex && (
              <button
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100 -mr-4"
                aria-label="Next categories"
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            )}
          </div>

          {/* Dots Indicator */}
          {/* {maxIndex > 0 && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentIndex 
                      ? 'bg-gray-900 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default CategoryGrid;