'use client'
import React, { useState } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  FileVideoCamera,
  SquareChartGantt,
  Gem,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      <nav className="w-full shadow-sm py-3 flex items-center justify-around">
        {/* Mobile/Tablet View */}
        <div className="lg:hidden w-full flex items-center justify-between px-4">
          {/* Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-secondary"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Center Logo */}
          <Image
            src="/logo.png"
            alt="MN Jewel Park"
            width={180}
            height={60}
            className="object-contain"
            onClick={() => router.push('/')}
          />

          {/* Right Icons */}
          <div className="flex items-center gap-4 text-secondary">
            <User className="w-5 h-5 cursor-pointer" />
            <ShoppingCart className="w-5 h-5 cursor-pointer" />
          </div>
        </div>

        {/* Desktop View - Original Layout */}
        <div className="hidden lg:flex w-full items-center justify-around">
          {/* Left: Logo */}
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              className="cursor-pointer"
              alt="MN Jewel Park"
              width={280}
              height={100}
              onClick={() => router.push('/')} 
            />
          </div>

          {/* Center: Search + Buttons */}
          <div className="flex items-center justify-evenly gap-10">
            {/* Virtual Shopping Button */}
            <button className="flex gap-2 items-center border-0 px-6 py-2 rounded-full shadow text-sm font-medium hover:bg-[#800040] hover:text-white transition">
              <FileVideoCamera className="text-secondary h-5 w-5 font-thin" />
              <span className="text-black">Virtual Shopping</span>
            </button>

            {/* Search Bar */}
            <div className="flex items-center rounded-full border border-yellow-400 shadow px-3 py-2 w-96">
              <input
                type="text"
                placeholder="Search for Best Collections"
                className="flex-1 text-sm bg-transparent placeholder:text-gray-400 placeholder:text-xs"
              />
              <Search className="w-4 h-4 text-gray-500" />
            </div>

            {/* Scheme Button */}
            <button className="flex gap-2 px-6 py-2 rounded-full shadow text-sm font-medium hover:bg-[#800040] hover:text-white transition">
              <SquareChartGantt className="text-secondary h-5 w-5" />
              <span className="text-black">Scheme</span>
            </button>
            <div className="flex items-center gap-6 text-secondary">
              <Gem className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
              <Heart className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
              <User className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
              <ShoppingCart className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile/Tablet Menu Sidebar */}
      <div
        className={`lg:hidden fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold text-secondary">Menu</h2>
            <button onClick={() => setIsMenuOpen(false)}>
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex flex-col gap-4 p-4 overflow-y-auto">
            {/* Search Bar */}
            <div className="flex items-center rounded-full border border-yellow-400 shadow px-3 py-2">
              <input
                type="text"
                placeholder="Search for Best Collections"
                className="flex-1 text-sm bg-transparent placeholder:text-gray-400 placeholder:text-xs outline-none"
              />
              <Search className="w-4 h-4 text-gray-500" />
            </div>

            {/* Virtual Shopping */}
            <button className="flex gap-3 items-center px-4 py-3 rounded-lg hover:bg-gray-50 transition text-left w-full">
              <FileVideoCamera className="text-secondary h-5 w-5" />
              <span className="text-black font-medium">Virtual Shopping</span>
            </button>

            {/* Scheme */}
            <button className="flex gap-3 items-center px-4 py-3 rounded-lg hover:bg-gray-50 transition text-left w-full">
              <SquareChartGantt className="text-secondary h-5 w-5" />
              <span className="text-black font-medium">Scheme</span>
            </button>

            {/* Divider */}
            <hr className="my-2" />

            {/* Other Options */}
            <button className="flex gap-3 items-center px-4 py-3 rounded-lg hover:bg-gray-50 transition text-left w-full">
              <Gem className="text-secondary h-5 w-5" />
              <span className="text-black font-medium">Collections</span>
            </button>

            <button className="flex gap-3 items-center px-4 py-3 rounded-lg hover:bg-gray-50 transition text-left w-full">
              <Heart className="text-secondary h-5 w-5" />
              <span className="text-black font-medium">Wishlist</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Navbar;