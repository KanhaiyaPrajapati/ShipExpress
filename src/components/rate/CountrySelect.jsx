"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";

/**
 * Reusable searchable country selector backed by a structured country array ({ id, name, code }).
 */
export default function CountrySelect({
  id,
  label,
  required = false,
  countries = [],
  value,
  onChange,
  placeholder = "Select a country",
  error,
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef(null);
  const searchInputRef = useRef(null);
  const listRef = useRef(null);
  const listboxId = useId();

  const selectedCountry = useMemo(
    () => countries.find((country) => Number(country.id) === Number(value)) || null,
    [countries, value]
  );

  const filteredCountries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return countries;
    return countries.filter((country) =>
      country.name.toLowerCase().includes(query)
    );
  }, [countries, searchQuery]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const openDropdown = () => {
    if (disabled) return;
    setSearchQuery("");
    const currentIndex = countries.findIndex(
      (country) => Number(country.id) === Number(value)
    );
    setHighlightedIndex(currentIndex >= 0 ? currentIndex : 0);
    setIsOpen(true);
  };

  const handleToggle = () => {
    if (isOpen) {
      setIsOpen(false);
    } else {
      openDropdown();
    }
  };

  const handleSelect = (country) => {
    onChange(country.id, country);
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleKeyDown = (event) => {
    if (disabled) return;

    if (!isOpen) {
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
        event.preventDefault();
        openDropdown();
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        filteredCountries.length > 0 ? Math.min(prev + 1, filteredCountries.length - 1) : 0
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
      return;
    }

    if (event.key === "Enter" && filteredCountries[highlightedIndex]) {
      event.preventDefault();
      handleSelect(filteredCountries[highlightedIndex]);
    }
  };

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeOption = listRef.current.querySelector(
      `[data-index="${highlightedIndex}"]`
    );
    if (activeOption) {
      activeOption.scrollIntoView({ block: "nearest" });
    }
  }, [highlightedIndex, isOpen]);

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <label htmlFor={id} className="block text-sm font-semibold text-[#0C1B2E]">
        {label} {required && <span className="text-[#FF5800]">*</span>}
      </label>

      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={handleToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl border bg-white px-4 py-3 text-left text-sm transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${
          error
            ? "border-red-400 focus:ring-red-200"
            : isOpen
              ? "border-[#FF5800] ring-2 ring-[#FF5800]/20"
              : "border-slate-200 focus:border-[#FF5800] focus:ring-[#FF5800]/20"
        }`}
      >
        <span className={selectedCountry ? "truncate text-[#0C1B2E]" : "truncate text-slate-400"}>
          {selectedCountry ? (
            <span className="inline-flex items-center gap-2">
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-600">
                {selectedCountry.code}
              </span>
              <span className="font-medium">{selectedCountry.name}</span>
            </span>
          ) : (
            placeholder
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#FF5800]" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
          <div className="border-b border-slate-100 p-2">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setHighlightedIndex(0);
                }}
                placeholder="Search country..."
                aria-label={`Search ${label}`}
                className="w-full rounded-lg border border-slate-200 bg-[#F4F7FB] py-2 pl-9 pr-8 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:border-[#FF5800] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setHighlightedIndex(0);
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear country search"
                  className="absolute right-2 rounded p-1 text-slate-400 hover:text-[#0C1B2E]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label={label}
            className="max-h-60 overflow-y-auto py-1"
          >
            {filteredCountries.length === 0 ? (
              <li className="px-4 py-3 text-center text-xs text-slate-500">
                No matching countries found.
              </li>
            ) : (
              filteredCountries.map((country, index) => {
                const isSelected = Number(country.id) === Number(value);
                const isHighlighted = index === highlightedIndex;

                return (
                  <li
                    key={country.id}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    onClick={() => handleSelect(country)}
                    className={`flex cursor-pointer items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                      isSelected
                        ? "bg-[#FF5800]/10 font-semibold text-[#FF5800]"
                        : isHighlighted
                          ? "bg-[#F4F7FB] text-[#0C1B2E]"
                          : "text-[#0C1B2E]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="w-7 shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-center text-[11px] font-bold uppercase text-slate-600">
                        {country.code}
                      </span>
                      <span className="truncate">{country.name}</span>
                    </span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-[#FF5800]" />}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}

      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
