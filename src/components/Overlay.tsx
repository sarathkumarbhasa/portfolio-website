'use client';

import { MotionValue, motion, useTransform } from 'framer-motion';

interface OverlayProps {
    progress: MotionValue<number>;
}

const Section = ({
    progress,
    range,
    yRange,
    className,
    children
}: {
    progress: MotionValue<number>;
    range: [number, number]; // [start, end] of visibility (fade in -> visible -> fade out)
    yRange: [string, string]; // Parallax movement
    className?: string;
    children: React.ReactNode;
}) => {
    // Split range into fadeIn, stay, fadeOut
    // e.g. range [0.25, 0.35] -> fade in 0.2-0.25, stay 0.25-0.35, fade out 0.35-0.4?
    // Let's simplfy: fade within the range?
    // User spec: 0%, 30%, 60%.

    // Mapping opacity: 
    // 0% section: 0->0.1 (visible), 0.1->0.2 (fade out).
    // Actually usually: 
    // In: range[0] - 0.05
    // Out: range[1] + 0.05

    const opacity = useTransform(
        progress,
        [range[0] - 0.05, range[0], range[1], range[1] + 0.05],
        [0, 1, 1, 0]
    );

    const y = useTransform(progress, [range[0], range[1]], yRange);

    return (
        <motion.div
            style={{ opacity, y }}
            className={`absolute w-full px-10 ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default function Overlay({ progress }: OverlayProps) {
    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-center">
            {/* Section 1: Center, 0% to 15% */}
            <Section
                progress={progress}
                range={[0.0, 0.15]}
                yRange={["0%", "-20%"]}
                className="top-[40%] text-center"
            >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white">
                    My Name.
                </h1>
                <p className="mt-4 text-xl text-gray-400">Creative Developer.</p>
            </Section>

            {/* Section 2: Left, 25% to 40% */}
            <Section
                progress={progress}
                range={[0.25, 0.40]}
                yRange={["20%", "-20%"]}
                className="top-[40%] text-left md:pl-32"
            >
                <h2 className="text-5xl md:text-7xl font-semibold text-white">
                    I build digital <br /> experiences.
                </h2>
            </Section>

            {/* Section 3: Right, 55% to 70% */}
            <Section
                progress={progress}
                range={[0.55, 0.70]}
                yRange={["20%", "-20%"]}
                className="top-[40%] text-right md:pr-32"
            >
                <h2 className="text-5xl md:text-7xl font-semibold text-white">
                    Bridging design <br /> and engineering.
                </h2>
            </Section>
        </div>
    );
}
