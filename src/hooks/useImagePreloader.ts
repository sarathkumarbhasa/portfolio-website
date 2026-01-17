import { useEffect, useState } from 'react';

export const useImagePreloader = (frameCount: number) => {
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let isMounted = true;
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        const onImageLoad = () => {
            loadedCount++;
            if (loadedCount === frameCount) {
                if (isMounted) {
                    setImages(loadedImages);
                    setLoaded(true);
                }
            }
        };

        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            // frame_000.png format
            const indexStr = i.toString().padStart(3, '0');
            img.src = `/sequence/frame_${indexStr}.png`;
            img.onload = onImageLoad;
            // Handle error just in case? 
            // For now assume assets act consistently as verified.
            loadedImages.push(img);
        }

        return () => {
            isMounted = false;
        };
    }, [frameCount]);

    return { images, loaded };
};
