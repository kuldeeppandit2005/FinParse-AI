import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full bg-white/80 backdrop-blur border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo pinned to extreme left */}
        <div className="flex items-center gap-3 mr-auto">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Smart Narration Parser"
              className="h-10 w-10 object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <div>
              <div className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition">
                Smart Narration Parser
              </div>
              <div className="text-xs text-gray-500 tracking-wide">
                Bank statement → Insights
              </div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            to="/step-1"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}
