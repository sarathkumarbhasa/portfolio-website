'use client';

import { useRef, useEffect } from 'react';
import { useScroll, useTransform, useMotionValueEvent, motion } from 'framer-motion';
import { useImagePreloader } from '@/hooks/useImagePreloader';
import Overlay from './Overlay';

interface ScrollyCanvasProps {
    numFrames: number;
}

export default function ScrollyCanvas({ numFrames }: ScrollyCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { images, loaded } = useImagePreloader(numFrames);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, numFrames - 1]);

    const render = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !loaded || !images[index]) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = images[index];

        // Handle high density displays
        const dpr = window.devicePixelRatio || 1;

        // Set canvas dimensions to match window (or container sticky area)
        // We update this on resize usually, but for now we can read from clientWidth/Height
        // Ideally we set width/height attributes on canvas, not just CSS

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);

        // Object-fit: cover logic
        const cw = window.innerWidth;
        const ch = window.innerHeight;
        const iw = img.width;
        const ih = img.height;

        const targetRatio = cw / ch;
        const imgRatio = iw / ih;

        let renderW, renderH, offsetX, offsetY;

        if (targetRatio > imgRatio) {
            // Canvas is wider than image -> fit width
            renderW = cw;
            renderH = cw / imgRatio;
            offsetX = 0;
            offsetY = (ch - renderH) / 2;
        } else {
            // Canvas is taller than image -> fit height
            renderH = ch;
            renderW = ch * imgRatio;
            offsetX = (cw - renderW) / 2;
            offsetY = 0;
        }

        ctx.clearRect(0, 0, cw, ch);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    };

    useMotionValueEvent(currentIndex, "change", (latest) => {
        render(Math.round(latest));
    });

    // Initial render when loaded
    useEffect(() => {
        if (loaded) {
            render(0);
        }
    }, [loaded]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            // Re-render current frame
            render(Math.round(currentIndex.get()));
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [loaded, currentIndex]);

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-[#121212]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {!loaded && (
                    <div className="flex h-full w-full items-center justify-center text-white">
                        Loading Experience...
                    </div>
                )}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <Overlay progress={scrollYProgress} />

            </div>
        </div>
    );
}
