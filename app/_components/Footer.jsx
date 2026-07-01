"use client";
import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white text-slate-500 border-t border-slate-200 py-6">
      <div className="container mx-auto px-4 text-center space-y-4">
        {/* --- Social Links --- */}


        {/* --- Copyright --- */}
        <p className="text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-slate-900 font-semibold">Hamza</span> - All Rights Reserved
        </p>


      </div>
    </footer>
  );
}
