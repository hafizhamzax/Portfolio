"use client";
import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800 py-3">
      <div className="container mx-auto px-4 text-center space-y-4">
        {/* --- Social Links --- */}


        {/* --- Copyright --- */}
        <p className="text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-white font-semibold">Hamza</span> — All Rights Reserved
        </p>


      </div>
    </footer>
  );
}
