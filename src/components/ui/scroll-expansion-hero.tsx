import {
  useEffect,
  useRef,
  useState,
  ReactNode,
  TouchEvent,
  WheelEvent,
} from 'react';
import { motion } from 'motion/react';

interface ScrollExpandMediaProps {
  mediaType?: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
}

export const ScrollExpandMedia = ({
  mediaType = 'video',
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  children,
}: ScrollExpandMediaProps) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showContent, setShowContent] = useState<boolean>(false);
  const [isMobileState, setIsMobileState] = useState<boolean>(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState<boolean>(false);
  const [touchStartY, setTouchStartY] = useState<number>(0);
  const [shouldLoadVideo, setShouldLoadVideo] = useState<boolean>(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastSnapTime = useRef<number>(0);
  const lastContractTime = useRef<number>(0);

  // Lazy-load video only when approaching viewport, and pause when scrolled away
  useEffect(() => {
    if (mediaType !== 'video') return;
    const node = sectionRef.current;
    if (!node) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    loadObserver.observe(node);

    const playObserver = new IntersectionObserver(
      (entries) => {
        const video = videoRef.current;
        if (!video) return;
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    playObserver.observe(node);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [mediaType]);

  useEffect(() => {
    setScrollProgress(0);
    setShowContent(false);
    setMediaFullyExpanded(false);
  }, [mediaType]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent | Event) => {
      const wheelEvent = e as unknown as WheelEvent;
      const node = sectionRef.current;
      const rect = node?.getBoundingClientRect();
      
      const rectHeight = rect?.height || window.innerHeight * 0.75;
      const navbarHeight = 100; // Account for fixed navbar
      const targetTop = navbarHeight + Math.max(0, (window.innerHeight - navbarHeight - rectHeight) / 2);
      
      // Adjust scroll progress on wheel
      if (mediaFullyExpanded && wheelEvent.deltaY < 0 && rect && rect.top >= targetTop - 5) {
        e.preventDefault();
        window.scrollTo(0, window.scrollY + rect.top - targetTop);
        
        if (lastSnapTime.current === 0) {
          lastSnapTime.current = Date.now();
          return;
        }
        
        // Strict boundary: Kill momentum for 600ms to enforce "snap first before contracting"
        if (Date.now() - lastSnapTime.current < 600) {
          return;
        }
        
        setMediaFullyExpanded(false);
        lastSnapTime.current = 0;
      } else if (!mediaFullyExpanded) {
        lastSnapTime.current = 0; // reset
        
        if (scrollProgress === 0 && wheelEvent.deltaY < 0) {
          if (lastContractTime.current === 0) {
             lastContractTime.current = Date.now();
          }
          // Strict boundary: Kill momentum for 600ms to enforce "contract before scrolling up"
          if (Date.now() - lastContractTime.current < 600) {
             e.preventDefault();
             return;
          }
          return;
        }
        
        // Let user scroll down until section is centered
        if (scrollProgress === 0 && wheelEvent.deltaY > 0 && rect && rect.top > targetTop + 5) {
          return;
        }
        
        // Ensure perfect snapping when trapping scroll for the first time
        if (scrollProgress === 0 && wheelEvent.deltaY > 0 && rect) {
          window.scrollTo(0, window.scrollY + rect.top - targetTop);
        }

        e.preventDefault();
        lastContractTime.current = 0; // reset

        const scrollDelta = wheelEvent.deltaY * 0.0009;
        const newProgress = Math.min(
          Math.max(scrollProgress + scrollDelta, 0),
          1
        );
        setScrollProgress(newProgress);

        if (newProgress >= 1) {
          setMediaFullyExpanded(true);
          setShowContent(true);
        } else if (newProgress < 0.75) {
          setShowContent(false);
        }
      }
    };

    const handleTouchStart = (e: TouchEvent | Event) => {
      const touchEvent = e as unknown as TouchEvent;
      setTouchStartY(touchEvent.touches[0].clientY);
    };

    const handleTouchMove = (e: TouchEvent | Event) => {
      const touchEvent = e as unknown as TouchEvent;
      if (!touchStartY) return;

      const touchY = touchEvent.touches[0].clientY;
      const deltaY = touchStartY - touchY;
      const node = sectionRef.current;
      const rect = node?.getBoundingClientRect();

      const rectHeight = rect?.height || window.innerHeight * 0.75;
      const navbarHeight = 100;
      const targetTop = navbarHeight + Math.max(0, (window.innerHeight - navbarHeight - rectHeight) / 2);

      if (mediaFullyExpanded && deltaY < -20 && rect && rect.top >= targetTop - 5) {
        e.preventDefault();
        window.scrollTo(0, window.scrollY + rect.top - targetTop);

        if (lastSnapTime.current === 0) {
          lastSnapTime.current = Date.now();
          return;
        }

        if (Date.now() - lastSnapTime.current < 600) {
          return; // kill momentum
        }

        setMediaFullyExpanded(false);
        lastSnapTime.current = 0;
      } else if (!mediaFullyExpanded) {
        lastSnapTime.current = 0; // reset
        
        if (scrollProgress === 0 && deltaY < 0) {
          if (lastContractTime.current === 0) {
             lastContractTime.current = Date.now();
          }
          if (Date.now() - lastContractTime.current < 600) {
             e.preventDefault();
             return;
          }
          return;
        }
        
        // Let user scroll down until section is centered
        if (scrollProgress === 0 && deltaY > 0 && rect && rect.top > targetTop + 5) {
          return;
        }
        
        // Ensure perfect snapping
        if (scrollProgress === 0 && deltaY > 0 && rect) {
          window.scrollTo(0, window.scrollY + rect.top - targetTop);
        }

        e.preventDefault();
        lastContractTime.current = 0;

        // Increase sensitivity for mobile, especially when scrolling back
        const scrollFactor = deltaY < 0 ? 0.008 : 0.005; // Higher sensitivity for scrolling back
        const scrollDelta = deltaY * scrollFactor;
        const newProgress = Math.min(
          Math.max(scrollProgress + scrollDelta, 0),
          1
        );
        setScrollProgress(newProgress);

        if (newProgress >= 1) {
          setMediaFullyExpanded(true);
          setShowContent(true);
        } else if (newProgress < 0.75) {
          setShowContent(false);
        }

        setTouchStartY(touchY);
      }
    };

    const handleTouchEnd = (): void => {
      setTouchStartY(0);
    };

    const handleScroll = (): void => {
      if (!mediaFullyExpanded && sectionRef.current) {
        // Prevent scrolling past this section until fully expanded
        const rect = sectionRef.current.getBoundingClientRect();
        const rectHeight = rect?.height || window.innerHeight * 0.75;
        const navbarHeight = 100;
        const targetTop = navbarHeight + Math.max(0, (window.innerHeight - navbarHeight - rectHeight) / 2);
        
        // Snap the section to the exact center of the screen
        if (rect.top <= targetTop) {
          window.scrollTo(0, window.scrollY + rect.top - targetTop);
        }
      }
    };

    const node = sectionRef.current;
    if (node) {
      node.addEventListener('wheel', handleWheel as EventListener, { passive: false });
      node.addEventListener('touchstart', handleTouchStart as EventListener, { passive: false });
      node.addEventListener('touchmove', handleTouchMove as EventListener, { passive: false });
      node.addEventListener('touchend', handleTouchEnd as EventListener);
    }
    window.addEventListener('scroll', handleScroll as EventListener);

    return () => {
      if (node) {
        node.removeEventListener('wheel', handleWheel as EventListener);
        node.removeEventListener('touchstart', handleTouchStart as EventListener);
        node.removeEventListener('touchmove', handleTouchMove as EventListener);
        node.removeEventListener('touchend', handleTouchEnd as EventListener);
      }
      window.removeEventListener('scroll', handleScroll as EventListener);
    };
  }, [scrollProgress, mediaFullyExpanded, touchStartY]);

  useEffect(() => {
    const checkIfMobile = (): void => {
      setIsMobileState(window.innerWidth < 768);
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const mediaWidth = 300 + scrollProgress * (isMobileState ? 650 : 1250);
  const mediaHeight = 400 + scrollProgress * (isMobileState ? 200 : 400);
  const textTranslateX = scrollProgress * (isMobileState ? 180 : 150);

  const firstWord = title ? title.split(' ')[0] : '';
  const restOfTitle = title ? title.split(' ').slice(1).join(' ') : '';

  return (
    <div
      ref={sectionRef}
      className='transition-colors duration-700 ease-in-out overflow-x-hidden w-full relative'
    >
      <section className='relative flex flex-col items-center justify-start min-h-[75dvh]'>
        <div className='relative w-full flex flex-col items-center min-h-[75dvh]'>
          <motion.div
            className='absolute inset-0 z-0 h-full'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.1 }}
          >
            <img
              src={bgImageSrc}
              alt='Background'
              loading='lazy'
              decoding='async'
              className='w-screen h-[75dvh] object-cover object-center'
            />
            <div className='absolute inset-0 bg-black/40 backdrop-blur-sm' />
          </motion.div>

          <div className='container mx-auto flex flex-col items-center justify-start relative z-10'>
            <div className='flex flex-col items-center justify-center w-full h-[75dvh] relative'>
              <div
                className='absolute z-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-none rounded-[24px]'
                style={{
                  width: `${mediaWidth}px`,
                  height: `${mediaHeight}px`,
                  maxWidth: '100vw',
                  maxHeight: '75vh',
                  boxShadow: '0px 0px 50px rgba(0, 0, 0, 0.5)',
                }}
              >
                {mediaType === 'video' ? (
                  mediaSrc.includes('youtube.com') ? (
                    <div className='relative w-full h-full pointer-events-none'>
                      <iframe
                        width='100%'
                        height='100%'
                        src={
                          mediaSrc.includes('embed')
                            ? mediaSrc +
                              (mediaSrc.includes('?') ? '&' : '?') +
                              'autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1'
                            : mediaSrc.replace('watch?v=', 'embed/') +
                              '?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=' +
                              mediaSrc.split('v=')[1]
                        }
                        className='w-full h-full rounded-[24px]'
                        frameBorder='0'
                        allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                        allowFullScreen
                      />
                      <div
                        className='absolute inset-0 z-10 rounded-[24px]'
                        style={{ pointerEvents: 'none' }}
                      ></div>

                      <motion.div
                        className='absolute inset-0 bg-black/30 rounded-[24px]'
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                  ) : (
                    <div className='relative w-full h-full pointer-events-none'>
                      <video
                        ref={videoRef}
                        src={shouldLoadVideo ? mediaSrc : undefined}
                        poster={posterSrc || bgImageSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload={shouldLoadVideo ? 'metadata' : 'none'}
                        className='w-full h-full object-cover rounded-[24px]'
                        controls={false}
                        disablePictureInPicture
                        disableRemotePlayback
                      />
                      <div
                        className='absolute inset-0 z-10 rounded-[24px]'
                        style={{ pointerEvents: 'none' }}
                      ></div>

                      <motion.div
                        className='absolute inset-0 bg-black/30 rounded-[24px]'
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                  )
                ) : (
                  <div className='relative w-full h-full'>
                    <img
                      src={mediaSrc}
                      alt={title || 'Media content'}
                      className='w-full h-full object-cover rounded-[24px]'
                    />

                    <motion.div
                      className='absolute inset-0 bg-black/50 rounded-[24px]'
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: 0.7 - scrollProgress * 0.3 }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>
                )}

                <div className='flex flex-col items-center text-center relative z-10 mt-4 transition-none'>
                  {date && (
                    <p
                      className='text-sm md:text-base font-bold tracking-[0.2em] uppercase text-gold'
                      style={{ transform: `translateX(-${textTranslateX}vw)` }}
                    >
                      {date}
                    </p>
                  )}
                  {scrollToExpand && (
                    <p
                      className='text-white/60 font-medium text-center text-sm'
                      style={{ transform: `translateX(${textTranslateX}vw)` }}
                    >
                      {scrollToExpand}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`flex items-center justify-center text-center gap-2 md:gap-4 w-full relative z-10 transition-none flex-col ${
                  textBlend ? 'mix-blend-difference' : 'mix-blend-normal'
                }`}
              >
                <motion.h2
                  className='font-display font-extrabold text-[4rem] md:text-[6rem] lg:text-[8rem] leading-[0.85] tracking-tight text-white drop-shadow-2xl transition-none'
                  style={{ transform: `translateX(-${textTranslateX}vw)` }}
                >
                  {firstWord}
                </motion.h2>
                <motion.h2
                  className='font-display font-extrabold text-[4rem] md:text-[6rem] lg:text-[8rem] leading-[0.85] tracking-tight text-gold drop-shadow-2xl transition-none'
                  style={{ transform: `translateX(${textTranslateX}vw)` }}
                >
                  {restOfTitle}
                </motion.h2>
              </div>
            </div>

            <motion.section
              className='flex flex-col w-full max-w-5xl mx-auto px-6 py-12 md:py-24'
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.7 }}
            >
              {children}
            </motion.section>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandMedia;
