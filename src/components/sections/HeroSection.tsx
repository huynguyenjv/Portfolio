import Section from "../ui/Section";
import Button from "../ui/Button";

export default function HeroSection() {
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
            <span className="text-sm text-gray-300 font-medium">Available for new projects</span>
          </div>

          {/* Main heading */}
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Hi, I'm a{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Backend Developer
            </span>
          </h1>

          {/* Subtitle */}
          <p 
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            I build scalable backend systems and microservices. Specialized in Java Spring Boot, 
            Python, React.js, and modern distributed architecture with Kafka, Elasticsearch, and cloud technologies.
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
              View Projects
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </Button>
          </div>

          {/* Stats or highlights */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <div className="text-center" data-aos="zoom-in" data-aos-delay="600">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">5+</div>
              <div className="text-sm text-gray-400">Years Experience</div>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="700">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">30+</div>
              <div className="text-sm text-gray-400">Backend Services</div>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="800">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">99.9%</div>
              <div className="text-sm text-gray-400">System Uptime</div>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="900">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-sm text-gray-400">API Monitoring</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-gray-400">
            <span className="text-sm mb-2">Explore More</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </Section>
  );
}
