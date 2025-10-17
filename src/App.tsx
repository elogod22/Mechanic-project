import { useState } from 'react';
import { Menu, X, Wrench, Clock, Award, Phone, Mail, MapPin, Car, Settings, Gauge } from 'lucide-react';
import logo from '../src/img/Elotech Logo.png'
function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: Wrench,
      title: 'General Repairs',
      description: 'Comprehensive diagnostics and repairs for all vehicle makes and models',
      image: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Settings,
      title: 'Engine Service',
      description: 'Expert engine maintenance, tune-ups, and performance optimization',
      image: 'https://images.pexels.com/photos/279949/pexels-photo-279949.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Car,
      title: 'Brake Service',
      description: 'Professional brake inspection, repair, and replacement services',
      image: 'https://images.pexels.com/photos/13065685/pexels-photo-13065685.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Gauge,
      title: 'Diagnostics',
      description: 'Advanced computer diagnostics to identify and resolve issues',
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const features = [
    {
      icon: Clock,
      title: 'Fast Service',
      description: 'Quick turnaround without compromising quality'
    },
    {
      icon: Award,
      title: 'Certified Techs',
      description: 'ASE-certified mechanics with years of experience'
    },
    {
      icon: Wrench,
      title: 'Quality Parts',
      description: 'We use only premium OEM and aftermarket parts'
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      <nav className="fixed top-0 left-0 right-0 bg-neutral-900/95 backdrop-blur-sm z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
             <img src={logo} className='h-10 w-10' />
              {/* <Wrench className="h-8 w-8 text-orange-500" /> */}
              <span className="text-white text-xl font-bold">EloTech Mechanics</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-neutral-300 hover:text-orange-500 transition-colors duration-200">Home</a>
              <a href="#services" className="text-neutral-300 hover:text-orange-500 transition-colors duration-200">Services</a>
              <a href="#about" className="text-neutral-300 hover:text-orange-500 transition-colors duration-200">About</a>
              <a href="#contact" className="text-neutral-300 hover:text-orange-500 transition-colors duration-200">Contact</a>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-neutral-800 border-t border-neutral-700">
            <div className="px-4 py-3 space-y-3">
              <a href="#home" className="block text-neutral-300 hover:text-orange-500 transition-colors duration-200">Home</a>
              <a href="#services" className="block text-neutral-300 hover:text-orange-500 transition-colors duration-200">Services</a>
              <a href="#about" className="block text-neutral-300 hover:text-orange-500 transition-colors duration-200">About</a>
              <a href="#contact" className="block text-neutral-300 hover:text-orange-500 transition-colors duration-200">Contact</a>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Mechanic working"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/90 to-neutral-900/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Expert Auto Repair<br />You Can Trust
          </h1>
          <p className="text-xl md:text-2xl text-neutral-200 mb-8 max-w-2xl mx-auto">
            Professional automotive service with honest pricing and quality workmanship
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Schedule Service
            </a>
            <a
              href="#services"
              className="bg-white hover:bg-neutral-100 text-neutral-900 px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-all duration-300 transform hover:-translate-y-1"
              >
                <feature.icon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{feature.title}</h3>
                <p className="text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Our Services</h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Comprehensive automotive solutions for all your vehicle needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex items-center space-x-3">
                    <service.icon className="h-8 w-8 text-orange-500" />
                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-neutral-700 leading-relaxed">{service.description}</p>
                  <button className="mt-4 text-orange-600 font-semibold hover:text-orange-700 transition-colors duration-200">
                    Learn More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                25 Years of Excellence
              </h2>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                At EloTech Mechanics, we've been serving our community with honest, reliable auto repair services since 1999. Our team of ASE-certified technicians brings decades of combined experience to every job.
              </p>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                We believe in transparent pricing, quality workmanship, and building lasting relationships with our customers. Your vehicle is in expert hands.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-neutral-50 rounded-lg">
                  <div className="text-3xl font-bold text-orange-600 mb-1">25+</div>
                  <div className="text-neutral-600">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-neutral-50 rounded-lg">
                  <div className="text-3xl font-bold text-orange-600 mb-1">5000+</div>
                  <div className="text-neutral-600">Happy Customers</div>
                </div>
              </div>
            </div>
            <div className="relative h-96 md:h-full rounded-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/4488652/pexels-photo-4488652.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-neutral-300">
              Ready to service your vehicle? Contact us today
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-neutral-800 rounded-xl hover:bg-neutral-750 transition-colors duration-200">
              <Phone className="h-10 w-10 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-neutral-300">(555) 123-4567</p>
            </div>
            <div className="text-center p-8 bg-neutral-800 rounded-xl hover:bg-neutral-750 transition-colors duration-200">
              <Mail className="h-10 w-10 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-neutral-300">info@EloTechmechanics.com</p>
            </div>
            <div className="text-center p-8 bg-neutral-800 rounded-xl hover:bg-neutral-750 transition-colors duration-200">
              <MapPin className="h-10 w-10 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-neutral-300">Ugwuagba Obosi, Anambra State, Nigeria </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
            <div className="inline-block text-left space-y-2">
              <p className="text-neutral-300">Monday - Friday: 8:00 AM - 6:00 PM</p>
              <p className="text-neutral-300">Saturday: 9:00 AM - 4:00 PM</p>
              <p className="text-neutral-300">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-neutral-950 text-neutral-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 EloTech Mechanics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
