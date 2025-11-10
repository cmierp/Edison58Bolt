import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onDiscoverClick: () => void;
}

const HeroSection = ({ onDiscoverClick }: HeroSectionProps) => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.5;
  const opacity = Math.max(0, 1 - scrollY / 500);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <div
        className="absolute inset-0 transition-transform duration-200 ease-out"
        style={{
          transform: `translateY(${parallaxOffset}px) scale(${1 + scrollY * 0.0001})`,
        }}
      >
        <img
          src="/Fachada.png"
          alt="Edison 58 Building"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
      </div>

      <div
        className="absolute inset-0 bg-black/20"
        style={{ opacity: 1 - opacity }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="text-center px-6 max-w-6xl"
          style={{ opacity }}
        >
          <div className="mb-8">
            <div
              className={`transform transition-all duration-1500 ease-out ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-20 opacity-0'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent blur-3xl animate-pulse" />
                <h1 className="relative text-6xl md:text-8xl lg:text-[10rem] font-extralight tracking-[-0.02em] mb-2">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-300 to-amber-500 drop-shadow-[0_0_30px_rgba(251,191,36,0.3)]">
                    EDISON 58
                  </span>
                </h1>
              </div>
            </div>
          </div>

          <div
            className={`transform transition-all duration-1500 ease-out ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-20 opacity-0'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <div className="relative inline-block">
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent mx-auto mb-6" />
              <p className="text-xl md:text-3xl lg:text-4xl font-light tracking-wide text-zinc-300 mb-6">
                Una declaración de diseño e historia
              </p>
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent mx-auto" />
            </div>
          </div>

          <div
            className={`transform transition-all duration-1500 ease-out mt-16 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-20 opacity-0'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            <button
              onClick={onDiscoverClick}
              className="group relative px-14 py-5 bg-transparent border-2 border-amber-400/40 hover:border-amber-400 transition-all duration-700 overflow-hidden backdrop-blur-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/20 to-amber-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <div className="absolute inset-0 bg-amber-400/0 group-hover:bg-amber-400/5 transition-all duration-500" />
              <span className="relative text-amber-300 group-hover:text-amber-200 tracking-[0.25em] text-sm font-light uppercase transition-colors duration-500">
                Descubre más
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`absolute bottom-12 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{
          transitionDelay: '1400ms',
          opacity: opacity
        }}
      >
        <div className="animate-bounce">
          <ChevronDown className="w-8 h-8 text-amber-400/60" strokeWidth={1.5} />
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
