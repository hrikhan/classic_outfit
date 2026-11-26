import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, ArrowRight } from "lucide-react";
import { productService } from "@/services/productService";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/currency";

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return <SearchBarModal onClose={onClose} />;
};

const SearchBarModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const items = await productService.getProducts({ searchQuery: trimmed });
        setResults(items.slice(0, 5));
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  const displayedResults = query.trim() ? results : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    onClose();
  };

  const handleSelectProduct = (slug: string) => {
    navigate(`/product/${slug}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-16 px-4 sm:px-6 animate-in fade-in duration-200">
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Form */}
        <form onSubmit={handleSubmit} className="relative flex items-center border-b border-gray-100 p-4">
          <Search className="w-5 h-5 text-gray-400 ml-2" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Three Piece, Kurti, Saree, Lungi, Shirts..."
            className="w-full px-4 py-2 text-base text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1.5 text-gray-400 hover:text-gray-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-2 text-xs font-semibold text-gray-500 hover:text-brand-accent px-2.5 py-1.5 rounded-lg border border-gray-200"
          >
            ESC
          </button>
        </form>

        {/* Live Suggestions List */}
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!query.trim() ? (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Trending Searches in Nagurpur & Tangail
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Three Piece",
                  "Tangail Jamdani Saree",
                  "Cotton Lungi",
                  "Chikankari Kurti",
                  "Festive Salwar Kameez",
                  "Oxford Shirt",
                ].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      navigate(`/products?q=${encodeURIComponent(term)}`);
                      onClose();
                    }}
                    className="text-xs bg-gray-100 hover:bg-brand-accent-soft hover:text-brand-accent text-gray-700 px-3 py-1.5 rounded-full transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : isSearching ? (
            <p className="text-sm text-center py-6 text-gray-400">Searching products...</p>
          ) : displayedResults.length > 0 ? (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Matching Products ({displayedResults.length})
              </p>
              {displayedResults.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelectProduct(product.slug)}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-brand-surface cursor-pointer transition-colors group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-14 object-cover rounded-lg shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-brand-accent">{product.category}</p>
                    <h4 className="text-sm font-semibold text-gray-900 group-hover:text-brand-accent transition-colors truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs font-bold text-brand-primary mt-0.5">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all" />
                </div>
              ))}

              <button
                onClick={handleSubmit}
                className="w-full text-center py-2.5 text-xs font-bold text-brand-accent hover:bg-brand-accent-soft rounded-xl transition-colors border border-brand-accent/20 mt-2"
              >
                See all results for "{query}"
              </button>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p className="text-sm font-medium">No outfits found matching "{query}"</p>
              <p className="text-xs text-gray-400 mt-1">Try checking your spelling or search by category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
