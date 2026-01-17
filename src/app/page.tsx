'use client';

import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="w-full bg-[#121212]">
      {/* 
        Scroll container is managed by ScrollyCanvas which has 500vh height.
        We pass the sequence length (120 frames).
      */}
      <ScrollyCanvas numFrames={120} />

      {/* Projects appear after the scroll sequence */}
      <Projects />

      <footer className="w-full py-12 text-center text-gray-500 bg-[#121212]">
        <p>© {new Date().getFullYear()} Creative Developer Portfolio. All rights reserved.</p>
      </footer>
    </main>
  );
}
