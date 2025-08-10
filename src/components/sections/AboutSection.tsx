import Section from "../ui/Section";
import AvatarDev from "../../assets/img1.jpg"

export default function AboutSection() {
  const skills = [
    { name: 'Java & Spring Boot', level: 95 },
    { name: 'Microservices Architecture', level: 90 },
    { name: 'Python Development', level: 85 },
    { name: 'React.js & Frontend', level: 80 },
    { name: 'Apache Kafka & Messaging', level: 88 },
    { name: 'Elasticsearch & Search', level: 85 },
    { name: 'Keycloak & Security', level: 82 },
    { name: 'LLM Integration & AI', level: 75 },
  ];

  const experiences = [
    {
      id: 'exp-1',
      title: 'Senior Backend Developer',
      company: 'Enterprise Solutions Inc.',
      period: '2022 - Present',
      description: 'Lead backend development with Spring Boot microservices, Kafka messaging, and cloud architecture'
    },
    {
      id: 'exp-2',
      title: 'Java Developer',
      company: 'Fintech Startup',
      period: '2020 - 2022',
      description: 'Built scalable financial systems with Java, integrated payment gateways and implemented security with Keycloak'
    },
    {
      id: 'exp-3',
      title: 'Full Stack Developer',
      company: 'Tech Agency',
      period: '2019 - 2020',
      description: 'Started career developing web applications with Java Spring and React.js frontend'
    }
  ];

  return (
    <Section id="about" className="bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            About <span className="text-blue-400">Me</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            With 5+ years of experience in backend development, I'm passionate about building 
            scalable distributed systems and integrating cutting-edge technologies like AI/ML.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Image and intro */}
          <div className="space-y-8" data-aos="fade-right">
            {/* Profile image placeholder */}
            <div className="relative" data-aos="zoom-in" data-aos-delay="100">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-gray-800 to-gray-700 rounded-3xl shadow-large flex items-center justify-center border border-gray-700">
                <div className="text-center">
                  <div className="w-40 h-40 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4">
                    <img src={AvatarDev} alt="Profile" className="w-full h-full rounded-full object-cover" />
                  </div>
                  <p className="text-primary-400 font-semibold text-xl">Nguyen Mai Bao Huy</p>
                    <p className="text-gray-400 mt-2">Backend Developer</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-600/20 rounded-full opacity-50"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-600/20 rounded-full opacity-50"></div>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-6 max-w-md mx-auto" data-aos="fade-up" data-aos-delay="200">
              <div className="text-center p-4 bg-gray-800 border border-gray-700 rounded-xl" data-aos="flip-up" data-aos-delay="300">
                <div className="text-2xl font-bold text-blue-400 mb-1">5+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-gray-800 border border-gray-700 rounded-xl" data-aos="flip-up" data-aos-delay="400">
                <div className="text-2xl font-bold text-blue-400 mb-1">30+</div>
                <div className="text-sm text-gray-400">Services Built</div>
              </div>
              <div className="text-center p-4 bg-gray-800 border border-gray-700 rounded-xl" data-aos="flip-up" data-aos-delay="500">
                <div className="text-2xl font-bold text-blue-400 mb-1">15+</div>
                <div className="text-sm text-gray-400">Technologies</div>
              </div>
              <div className="text-center p-4 bg-gray-800 border border-gray-700 rounded-xl" data-aos="flip-up" data-aos-delay="600">
                <div className="text-2xl font-bold text-blue-400 mb-1">99.9%</div>
                <div className="text-sm text-gray-400">System Uptime</div>
              </div>
            </div>
          </div>

          {/* Right side - Skills and experience */}
          <div className="space-y-12" data-aos="fade-left">
            {/* Skills */}
            <div data-aos="fade-up" data-aos-delay="200">
              <h3 className="text-2xl font-bold text-white mb-8">Technical Skills</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2" data-aos="slide-right" data-aos-delay={100 + index * 50}>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-blue-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience timeline */}
            <div data-aos="fade-up" data-aos-delay="400">
              <h3 className="text-2xl font-bold text-white mb-8">Work Experience</h3>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div 
                    key={exp.id} 
                    className="relative pl-8 pb-6 border-l-2 border-blue-600 last:border-l-0"
                    data-aos="fade-left" 
                    data-aos-delay={200 + index * 100}
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h4 className="text-lg font-bold text-white">{exp.title}</h4>
                        <span className="text-sm text-blue-400 font-medium">{exp.period}</span>
                      </div>
                      <p className="text-gray-300 font-medium mb-2">{exp.company}</p>
                      <p className="text-gray-400 text-sm">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
