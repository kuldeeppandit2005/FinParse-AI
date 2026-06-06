import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t ">
      <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-gray-600">
        <p className="font-medium text-gray-700">Smart Narration Parser</p>
        <p className="text-gray-500">
          © {new Date().getFullYear()} All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
