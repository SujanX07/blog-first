"use client";
import Link from "next/link";
import { useState } from "react";


export default function Header() {
 
  const categories = [ "Travel", "wellness", "Fitness", "wisdom"];

  return (
    <header className="bg-pink-700  w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex justify-between items-center h-16">
        <Link href="/" className="text-4xl font-bold text-cyan-500">BLOGS</Link>
      
        <nav className="flex space-x-6 items-center">
          <Link href="/" className="hover:text-purple-300 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-purple-300 transition-colors">About</Link>
          <div className="relative group">
            <button className="hover:text-purple-300 transition-colors">Categories</button>
            <div className="absolute top-8 left-0 bg-grey-300 border border-gray-800 rounded-lg shadow-lg p-4 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto z-50">
              <ul className="space-y-2">
                {categories.map((cat, idx) => (
                  <li key={idx}>
                    <Link href={`/category/${cat.toLowerCase()}`} className="block hover:text-purple-300 transition-colors">{cat}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>

       
        
      </div>

   
    </header>
  );
}
