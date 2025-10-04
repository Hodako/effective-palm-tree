"use client";

import React, { useState, useEffect, useRef } from "react";
import { Logo } from "./logo";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { Input } from "./ui/input";
import { UserNav } from "./user-nav";
import { CartIcon } from "./cart-icon";
import { Search, X, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ClientOnly } from "./client-only";

interface HeaderProps {
  logoImageKey: string | null;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice: number | null;
  imageKey: string;
  isFeatured: boolean;
  isBestSelling: boolean;
  order: number;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

const navItems = [
  { href: "/products", title: "Products" },
  { href: "/categories", title: "Categories" },
  { href: "/best-sellers", title: "Best Sellers" },
];

export const Header = ({ logoImageKey }: HeaderProps) => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedDescriptions, setExpandedDescriptions] = useState<Set<string>>(new Set());
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?query=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const toggleSearch = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (!isSearchExpanded) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  };

  const closeSearch = () => {
    setIsSearchExpanded(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleSearchChange = async (value: string) => {
    setSearchQuery(value);

    if (value.trim().length >= 2) {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/search-suggestions?query=${encodeURIComponent(value.trim())}`);
        if (response.ok) {
          const data = await response.json();
          setSearchResults(data.products || []);
        }
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsLoading(false);
      }
    } else {
      setSearchResults([]);
    }
  };

  const handleProductClick = (product: Product) => {
    window.location.href = `/products/${product.slug}`;
    closeSearch();
  };

  const toggleDescription = (productId: string) => {
    setExpandedDescriptions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  const truncateDescription = (description: string, maxLength: number = 40) => {
    if (description.length <= maxLength) return description;
    return description.substring(0, maxLength);
  };

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isSearchExpanded && searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        closeSearch();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchExpanded]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 gap-4">
          {/* Left Side: Mobile Menu & Logo */}
          <div className="flex items-center gap-2 md:gap-6">
            <MobileNav items={navItems} logoImageKey={logoImageKey} />
            <Logo logoImageKey={logoImageKey} />
          </div>

          {/* Search Bar (visible on all sizes, but centered on desktop) */}
          <div className="flex-1 px-4 relative hidden sm:block">
            <form onSubmit={handleSearchSubmit} className="relative w-full max-w-lg mx-auto">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search for products..."
                className="h-10 w-full rounded-full bg-muted/50 border-transparent focus:border-primary focus:bg-background focus:ring-primary pl-10"
              />
            </form>
          </div>

          {/* Right Side: Search, User Account / Cart */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Mobile Search Button */}
            <button
              onClick={toggleSearch}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors sm:hidden"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <UserNav />
            <ClientOnly>
              <CartIcon />
            </ClientOnly>
          </div>
        </div>

        {/* Desktop Main Nav */}
        <nav className="hidden md:block border-t border-border">
          <div className="container mx-auto px-4 flex justify-center items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Mobile Search Overlay */}
      {isSearchExpanded && (
        <div ref={searchContainerRef} className="fixed inset-0 z-50 bg-background sm:hidden">
          <div className="flex items-center h-16 px-4 border-b border-border">
            <button
              onClick={closeSearch}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors mr-3"
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </button>
            <form onSubmit={handleSearchSubmit} className="flex-1 relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search for products..."
                  className="h-10 w-full bg-muted/50 border-transparent focus:border-primary focus:bg-background focus:ring-primary pl-10"
                />
              </div>

              {/* Search Results Dropdown */}
              {searchQuery.trim().length >= 2 && (
                <div className="absolute top-full left-0 right-0 bg-background border border-border rounded-b-lg shadow-lg max-h-80 overflow-y-auto z-10">
                  {isLoading ? (
                    <div className="p-4 text-center text-muted-foreground">
                      Searching...
                    </div>
                  ) : searchResults.length > 0 ? (
                    <div className="py-2">
                      {searchResults.slice(0, 8).map((product) => (
                        <button
                          key={product.id}
                          onClick={() => handleProductClick(product)}
                          className="w-full px-4 py-3 text-left hover:bg-muted/50 transition-colors border-b border-border/50 last:border-b-0"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-muted rounded flex-shrink-0 flex items-center justify-center">
                              <span className="text-xs font-medium text-muted-foreground">
                                {product.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm truncate">{product.name}</div>
                              <div className="text-xs text-muted-foreground truncate">
                                ${product.price}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {expandedDescriptions.has(product.id) ? (
                                  <>
                                    {product.description}{" "}
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleDescription(product.id);
                                      }}
                                      className="text-primary underline text-xs"
                                    >
                                      Read less
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    {truncateDescription(product.description)}...
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleDescription(product.id);
                                      }}
                                      className="text-primary underline text-xs"
                                    >
                                      Read more
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                      {searchResults.length > 8 && (
                        <div className="px-4 py-2 text-center text-sm text-muted-foreground border-t border-border">
                          +{searchResults.length - 8} more results
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-muted-foreground">
                      No products found
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
};
