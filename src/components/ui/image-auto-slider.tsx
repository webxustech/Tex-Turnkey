import React from 'react';

export const ImageAutoSlider = () => {
  // Use Vite's glob import to automatically pull all images from the directory
  const imagesGlob = import.meta.glob('../../assets/gallary-images/*.{jpeg,jpg,png,webp}', { eager: true, import: 'default' });
  const displayImages = Object.values(imagesGlob) as string[];

  // Duplicate images for seamless loop
  const duplicatedImages = [...displayImages, ...displayImages, ...displayImages]; // Tripled to ensure continuous scrolling if few images

  if (!displayImages.length) return null;

  return (
    <>
      <style>{`
        @keyframes scroll-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.3333%); /* Move one set of images to the left */
          }
        }

        .infinite-scroll {
          animation: scroll-right 40s linear infinite;
        }

        .scroll-container {
          mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
          -webkit-mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
        }

        .image-item {
          transition: transform 0.3s ease, filter 0.3s ease;
        }

        .image-item:hover {
          transform: scale(1.05);
          filter: brightness(1.1);
        }
      `}</style>
      
      <div className="w-full h-[60vh] bg-background relative overflow-hidden flex items-center justify-center">
        {/* Scrolling images container */}
        <div className="relative z-10 w-full flex items-center justify-center py-8">
          <div className="scroll-container w-full max-w-[100vw] overflow-hidden">
            <div className="infinite-scroll flex gap-4 md:gap-6 w-max">
              {duplicatedImages.map((image, index) => (
                <div
                  key={index}
                  className="image-item flex-shrink-0 w-60 h-40 md:w-96 md:h-64 lg:w-[30rem] lg:h-80 rounded-xl overflow-hidden shadow-2xl border border-white/5"
                >
                  <img
                    src={image}
                    alt={`Gallery image ${(index % displayImages.length) + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
