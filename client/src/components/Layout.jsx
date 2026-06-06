import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* FULL-WIDTH WORKFLOW CONTAINER */}
      <div className="flex flex-1">
        {/* FULL HEIGHT SIDEBAR */}
        <aside className="w-72 bg-white border-r shadow-sm p-4">
          <Sidebar />
        </aside>

        {/* CONTENT */}
        <main className="flex-1 flex items-center justify-center p-8">
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}
