import { useEffect, useState } from 'react';

interface StorySectionProps {
  scrollProgress: number;
}

const StorySection = ({ scrollProgress }: StorySectionProps) => {
  const [activeElement, setActiveElement] = useState(0);

  useEffect(() => {
    const storySection = document.getElementById('story');
    if (!storySection) return;

    const rect = storySection.getBoundingClientRect();
    const sectionStart = window.scrollY + rect.top;
    const sectionHeight = rect.height;
    const scrolled = window.scrollY - sectionStart;
    const progress = scrolled / (sectionHeight - window.innerHeight);

    if (progress < 0.25) setActiveElement(0);
    else if (progress < 0.5) setActiveElement(1);
    else if (progress < 0.75) setActiveElement(2);
    else setActiveElement(3);
  }, [scrollProgress]);

  const elements = [
    {
      image: "/Foto 1.jpeg",
      title: "VIVE EN EL CORAZÓN DE MÉXICO",
      subtitle: "DONDE EL ARTE, LA CULTURA Y LA VIDA SE ENCUENTRAN",
      description: ""
    },
    {
      image: "/Foto 2.jpeg",
      title: "EN UN EDIFICIO QUE ES PATRIMONIO HISTÓRICO",
      subtitle: "DE LOS MISMOS ARQUITECTOS QUE EL FRONTÓN MÉXICO",
      description: ""
    },
    {
      image: "/Foto 3.jpeg",
      title: "UNA INVERSIÓN REAL",
      subtitle: "EN LA ZONA DE MAYOR PLUSVALÍA",
      description: "A una cuadra del Monumento a la Revolución"
    }
  ];

  return (
    <section id="story" className="relative min-h-[300vh] bg-black">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-zinc-900/50 via-black to-black" />

        {elements.map((element, index) => {
          const isActive = activeElement === index;
          const opacity = isActive ? 1 : 0;
          const scale = isActive ? 1 : 0.95;
          const blur = isActive ? 0 : 20;

          return (
            <div
              key={index}
              className="absolute inset-0 transition-all duration-1000 ease-out"
              style={{
                opacity,
                transform: `scale(${scale})`,
                filter: `blur(${blur}px)`
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />

              <div className="relative h-full flex items-center justify-center px-6">
                <div className="text-center max-w-5xl">
                  <div className="mb-6">
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8" />
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-tight mb-4">
                      {element.title}
                    </h2>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-extralight tracking-wider text-amber-400/80">
                      {element.subtitle}
                    </h3>
                  </div>
                  <p className="text-lg md:text-xl text-zinc-400 font-light tracking-wide">
                    {element.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex gap-3">
          {elements.map((_, index) => (
            <div
              key={index}
              className={`h-1 transition-all duration-500 ${
                activeElement === index
                  ? 'w-12 bg-amber-400'
                  : 'w-8 bg-zinc-700'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StorySection;
