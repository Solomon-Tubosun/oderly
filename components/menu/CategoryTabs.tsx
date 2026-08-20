"use client";

import { useState } from "react";
import { MenuCategory } from "@/types";

interface CategoryTabsProps {
  categories: MenuCategory[];
  activeCategory: string | null;
  onSelectCategory: (id: string | null) => void;
}

export function CategoryTabs({ categories, activeCategory, onSelectCategory }: CategoryTabsProps) {
  return (
    <div className="sticky top-16 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex gap-2 py-4 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => onSelectCategory(null)}
            className={`category-pill whitespace-nowrap ${!activeCategory ? "active" : ""}`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`category-pill whitespace-nowrap ${activeCategory === category.id ? "active" : ""}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
