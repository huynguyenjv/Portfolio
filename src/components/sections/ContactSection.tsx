import React from 'react';
import { Mail, Phone, MapPin, Clock, Github, Linkedin, Facebook } from 'lucide-react';
import ContactForm from '../ui/ContactForm';
import { siteContent } from '../../data/content';

export default function ContactSection() {
  const { contact } = siteContent;

  // Helper function to get icon components
  const getIcon = (iconType: string) => {
    const iconClass = "h-5 w-5";
    switch (iconType) {
      case 'mail': return <Mail className={iconClass} />;
      case 'phone': return <Phone className={iconClass} />;
      case 'mapPin': return <MapPin className={iconClass} />;
      case 'clock': return <Clock className={iconClass} />;
      case 'github': return <Github className={iconClass} />;
      case 'linkedin': return <Linkedin className={iconClass} />;
      case 'facebook': return <Facebook className={iconClass} />;
      default: return null;
    }
  };

  const contactInfo = contact.contactInfo.map(info => ({
    ...info,
    icon: getIcon(info.iconType)
  }));

  const socialLinks = contact.socialLinks.map(social => ({
    ...social,
    icon: getIcon(social.iconType)
  }));

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {contact.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {contact.title.split(' ').slice(-1)[0]}
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Contact Info */}
          <div className="space-y-8" data-aos="fade-right">
            {/* Contact Information */}
            <div className="bg-gray-800 rounded-2xl border border-gray-700 p-8" data-aos="fade-up" data-aos-delay="100">
              <h3 className="text-2xl font-bold text-white mb-6">{contact.sections.getInTouch}</h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={item.label} className="flex items-start gap-4" data-aos="slide-right" data-aos-delay={150 + index * 50}>
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-200">{item.label}</h4>
                      {item.href ? (
                        <a 
                          href={item.href}
                          className="text-gray-400 hover:text-blue-400 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-400">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gray-800 rounded-2xl border border-gray-700 p-8" data-aos="fade-up" data-aos-delay="200">
              <h3 className="text-2xl font-bold text-white mb-6">{contact.sections.connectWithMe}</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 transition-all duration-300 hover:scale-110 ${social.color}`}
                    title={social.label}
                    data-aos="zoom-in"
                    data-aos-delay={250 + index * 50}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="bg-gray-800 rounded-2xl border border-gray-700 p-8" data-aos="fade-up" data-aos-delay="300">
              <h3 className="text-2xl font-bold text-white mb-6">{contact.sections.specializingIn}</h3>
              <div className="flex flex-wrap gap-3">
                {contact.technologies.map((tech, index) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20 rounded-full text-sm font-medium text-blue-300"
                    data-aos="fade-up"
                    data-aos-delay={350 + index * 50}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div data-aos="fade-left">
            <ContactForm />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16" data-aos="fade-up" data-aos-delay="400">
          <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              {contact.cta.title}
            </h3>
            <p className="text-gray-300 mb-6">
              {contact.cta.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              {contact.cta.availability.map((item) => (
                <span key={item.status} className="flex items-center gap-2">
                  <div className={`w-2 h-2 bg-${item.color}-400 rounded-full`}></div>
                  {item.status}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
