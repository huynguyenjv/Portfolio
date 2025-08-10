import Section from "../ui/Section";
import Button from "../ui/Button";
import { siteContent } from "../../data/content";

export default function HeroSection() {
  const { hero } = siteContent;

  return (
    <Section id="home" className="relative min-h-[80vh] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-600/20 rounded-full mix-blend-screen filter blur-xl opacity-50 animate-bounce-light"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-purple-600/20 rounded-full mix-blend-screen filter blur-xl opacity-50 animate-bounce-light animation-delay-75"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-600/20 rounded-full mix-blend-screen filter blur-xl opacity-50 animate-bounce-light animation-delay-150"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col justify-center items-center min-h-[80vh] py-16">
        <div className="text-center max-w-5xl mx-auto px-4">
          {/* Greeting */}
          <div 
            className="inline-flex items-center px-4 py-2 bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-full mb-8"
            data-aos="fade-down"
            data-aos-delay="100"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm text-gray-300 font-medium">{hero.greeting}</span>
          </div>

          {/* Main heading */}
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {hero.headline.prefix}{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {hero.headline.highlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p 
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            {hero.subtitle}
          </p>

          {/* Action buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {hero.buttons.projects}
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {hero.buttons.contact}
            </Button>
          </div>

          {/* Stats or highlights */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            {hero.stats.map((stat, index) => (
              <div key={stat.label} className="text-center" data-aos="zoom-in" data-aos-delay={600 + (index * 100)}>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 sm:bottom-8 inset-x-0 flex justify-center animate-bounce">
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center text-gray-400 hover:text-blue-400 transition-colors cursor-pointer group px-4"
          >
            <span className="text-xs sm:text-sm mb-2 group-hover:text-blue-400 text-center">{hero.scrollText}</span>
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </div>
    </Section>
  );
}
