'use client';

export default function Projects() {
    const projects = [
        {
            title: "Neon Horizon",
            category: "Web App",
            description: "A futuristic dashboard for analyzing crypto markets in real-time.",
        },
        {
            title: "Echo Chambers",
            category: "Audio Visualizer",
            description: "Interactive 3D soundscapes powered by WebGL and WebAudio API.",
        },
        {
            title: "Zenith OS",
            category: "System Design",
            description: "Concept operating system interface for spatial computing.",
        },
        {
            title: "Aero Dynamics",
            category: "Landing Page",
            description: "Award-winning scroll experience for an aerospace startup.",
        },
    ];

    return (
        <section className="relative z-10 w-full bg-[#121212] px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-7xl">
                <h3 className="mb-16 text-3xl font-light tracking-wide text-white md:text-5xl">
                    Selected Works
                </h3>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:bg-white/10"
                        >
                            <div className="mb-48 h-48 w-full rounded-xl bg-gradient-to-br from-white/5 to-white/0 opacity-50 group-hover:scale-105 transition-transform duration-700" />

                            <div className="relative z-20">
                                <span className="mb-2 block text-sm uppercase tracking-widest text-[#a1a1aa]">
                                    {project.category}
                                </span>
                                <h4 className="mb-2 text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h4>
                                <p className="text-gray-400">
                                    {project.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
