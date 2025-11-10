import { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import RegistrationSection from './components/RegistrationSection';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrolled / maxScroll;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStory = () => {
    const storySection = document.getElementById('story');
    storySection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-black text-white">
      <HeroSection onDiscoverClick={scrollToStory} />
      <StorySection scrollProgress={scrollProgress} />
      <RegistrationSection />
    </div>
  );
}

export default App;
