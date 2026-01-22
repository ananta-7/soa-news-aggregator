"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useNews } from '@/context/NewsContext';
import { useTheme } from 'next-themes';
import { Search, Moon, Sun, Bookmark, Globe, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Country } from '@/types/news';
import { DateRangePicker } from '@/components/DateRangePicker';

const countries: { code: Country; name: string; flag: string }[] = [
  { code: 'us', name: 'United States', flag: '🇺🇸' },
  { code: 'gb', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'ca', name: 'Canada', flag: '🇨🇦' },
  { code: 'au', name: 'Australia', flag: '🇦🇺' },
  { code: 'in', name: 'India', flag: '🇮🇳' },
];

export function Navbar({ onSearch }: { onSearch?: (query: string) => void }) {
  const { country, setCountry, dateFilter, setDateFilter, bookmarks } = useNews();
  const { theme, setTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(searchQuery);
  };

  const currentCountry = countries.find((c) => c.code === country);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-zinc-950/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12 shadow-lg shadow-blue-500/30">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="font-bold text-xl hidden sm:inline-block tracking-tight text-blue-900 dark:text-blue-100">SOA NEWS</span>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md hidden md:flex relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <Input
            placeholder="Search news..."
            className="pl-10 rounded-full bg-zinc-100 dark:bg-zinc-900 border-none focus-visible:ring-1 focus-visible:ring-blue-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Date Filter */}
          <div className="hidden sm:block">
            <DateRangePicker
              date={dateFilter}
              setDate={setDateFilter}
            />
          </div>

          {/* Country Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <span className="text-lg">{currentCountry?.flag}</span>
                <span className="hidden lg:inline">{currentCountry?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {countries.map((c) => (
                <DropdownMenuItem
                  key={c.code}
                  className="gap-2 cursor-pointer"
                  onClick={() => setCountry(c.code)}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Bookmarks */}
          <Link href="/bookmarks">
            <Button variant="ghost" size="icon" className="relative">
              <Bookmark className="h-5 w-5" />
              {bookmarks.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">
                  {bookmarks.length}
                </span>
              )}
            </Button>
          </Link>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Search */}
      {isMobileMenuOpen && (
        <div className="md:hidden p-4 border-t bg-white dark:bg-zinc-950 animate-in slide-in-from-top duration-200">
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              placeholder="Search news..."
              className="flex-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <Button type="submit" variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
          </form>
          {/* Mobile Date Filter */}
          <div className="mt-4">
            <DateRangePicker
              date={dateFilter}
              setDate={setDateFilter}
              className="w-full"
            />
          </div>
        </div>
      )}
    </nav>
  );
}
