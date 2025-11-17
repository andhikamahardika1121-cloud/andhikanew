import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-on-scroll').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const pizzas = [
    {
      name: "Margherita Suprema",
      description: "Fresh mozzarella, San Marzano tomatoes, basil",
      price: "$18.99"
    },
    {
      name: "Quattro Formaggi",
      description: "Mozzarella, gorgonzola, parmesan, fontina",
      price: "$21.99"
    },
    {
      name: "Prosciutto e Rucola",
      description: "Prosciutto di Parma, arugula, shaved parmesan",
      price: "$24.99"
    },
    {
      name: "Diavola Piccante",
      description: "Spicy salami, hot peppers, mozzarella",
      price: "$20.99"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "The most authentic Italian pizza I've had outside of Italy! The crust is perfection.",
      rating: 5
    },
    {
      name: "Michael Chen",
      text: "Family-friendly atmosphere with incredible food. Our new favorite spot!",
      rating: 5
    },
    {
      name: "Emma Rodriguez",
      text: "Every bite is a taste of Italy. The ingredients are so fresh and flavorful!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-pizza-cream">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <h1 className={`text-3xl font-display font-bold transition-colors duration-300 ${scrolled ? 'text-pizza-red' : 'text-white'}`}>
                Pizza Hut
              </h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className={`font-body transition-colors duration-300 hover:text-pizza-red ${scrolled ? 'text-gray-800' : 'text-white'}`}>Home</a>
              <a href="#menu" className={`font-body transition-colors duration-300 hover:text-pizza-red ${scrolled ? 'text-gray-800' : 'text-white'}`}>Menu</a>
              <a href="#about" className={`font-body transition-colors duration-300 hover:text-pizza-red ${scrolled ? 'text-gray-800' : 'text-white'}`}>About</a>
              <a href="#contact" className={`font-body transition-colors duration-300 hover:text-pizza-red ${scrolled ? 'text-gray-800' : 'text-white'}`}>Contact</a>
            </div>
            <button className="bg-pizza-red text-white px-6 py-2 rounded-full font-body font-semibold hover:bg-red-700 transition-all duration-300 transform hover:scale-105">
              Order Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pizza-red via-red-600 to-pizza-brown"></div>
        <div className="absolute inset-0 bg-black opacity-20"></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-display font-bold text-white mb-6 animate-slide-up">
            Authentic Italian
            <span className="block text-pizza-gold">Pizza Experience</span>
          </h2>
          <p className="text-xl md:text-2xl text-white mb-8 font-body animate-slide-up-delay">
            Crafted with passion, served with love. Experience the taste of Italy in every bite.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-2">
            <button className="bg-pizza-gold text-pizza-dark px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
              Explore Menu
            </button>
            <button className="bg-white text-pizza-red px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
              Reserve Table
            </button>
          </div>
        </div>

        {/* Floating Pizza Elements */}
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-pizza-gold rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-white rounded-full opacity-10 animate-float-delay"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white fade-on-scroll opacity-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-5xl font-display font-bold text-pizza-red mb-2">50+</div>
              <div className="text-gray-600 font-body">Years Experience</div>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-5xl font-display font-bold text-pizza-red mb-2">100K+</div>
              <div className="text-gray-600 font-body">Happy Customers</div>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-5xl font-display font-bold text-pizza-red mb-2">25+</div>
              <div className="text-gray-600 font-body">Pizza Varieties</div>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-5xl font-display font-bold text-pizza-red mb-2">5★</div>
              <div className="text-gray-600 font-body">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gradient-to-b from-white to-pizza-cream fade-on-scroll opacity-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-pizza-dark mb-4">
              Our Signature Pizzas
            </h2>
            <p className="text-xl text-gray-600 font-body">
              Handcrafted with premium Italian ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pizzas.map((pizza, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="h-64 bg-gradient-to-br from-pizza-red to-pizza-brown relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 bg-pizza-gold rounded-full opacity-80 group-hover:scale-110 transition-transform duration-500"></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl group-hover:rotate-12 transition-transform duration-500">🍕</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display font-bold text-pizza-dark mb-2">
                    {pizza.name}
                  </h3>
                  <p className="text-gray-600 font-body mb-4">
                    {pizza.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-pizza-red">{pizza.price}</span>
                    <button className="bg-pizza-red text-white px-4 py-2 rounded-full font-body font-semibold hover:bg-red-700 transition-all duration-300 transform hover:scale-105">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white fade-on-scroll opacity-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-display font-bold text-pizza-dark mb-6">
                A Legacy of
                <span className="block text-pizza-red">Italian Excellence</span>
              </h2>
              <p className="text-lg text-gray-600 font-body mb-6 leading-relaxed">
                Since 1975, Pizza Hut has been bringing the authentic taste of Italy to families around the world. 
                Our commitment to quality ingredients, traditional recipes, and warm hospitality has made us a beloved 
                destination for pizza lovers everywhere.
              </p>
              <p className="text-lg text-gray-600 font-body mb-8 leading-relaxed">
                Every pizza is crafted with care using imported Italian flour, San Marzano tomatoes, and the finest 
                mozzarella. Our wood-fired ovens create that perfect crispy crust that keeps our customers coming back.
              </p>
              <button className="bg-pizza-red text-white px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105">
                Our Story
              </button>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-pizza-red to-pizza-brown rounded-3xl shadow-2xl transform hover:rotate-2 transition-transform duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-9xl">🍕</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-gradient-to-br from-pizza-red to-pizza-brown fade-on-scroll opacity-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-white mb-4">
              Special Offers
            </h2>
            <p className="text-xl text-pizza-cream font-body">
              Limited time deals you don't want to miss
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-display font-bold text-pizza-dark mb-3">Family Feast</h3>
              <p className="text-gray-600 font-body mb-4">2 Large Pizzas + Sides</p>
              <div className="text-4xl font-bold text-pizza-red mb-4">$39.99</div>
              <button className="bg-pizza-red text-white px-6 py-3 rounded-full font-body font-semibold hover:bg-red-700 transition-all duration-300">
                Order Now
              </button>
            </div>

            <div className="bg-pizza-gold rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-2xl font-display font-bold text-pizza-dark mb-3">Lunch Special</h3>
              <p className="text-gray-600 font-body mb-4">Personal Pizza + Drink</p>
              <div className="text-4xl font-bold text-pizza-red mb-4">$12.99</div>
              <button className="bg-pizza-red text-white px-6 py-3 rounded-full font-body font-semibold hover:bg-red-700 transition-all duration-300">
                Order Now
              </button>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="text-6xl mb-4">🎊</div>
              <h3 className="text-2xl font-display font-bold text-pizza-dark mb-3">Date Night</h3>
              <p className="text-gray-600 font-body mb-4">Large Pizza + Wine</p>
              <div className="text-4xl font-bold text-pizza-red mb-4">$29.99</div>
              <button className="bg-pizza-red text-white px-6 py-3 rounded-full font-body font-semibold hover:bg-red-700 transition-all duration-300">
                Order Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-pizza-cream fade-on-scroll opacity-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-pizza-dark mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 font-body">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-pizza-gold text-2xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 font-body mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-pizza-red to-pizza-gold rounded-full mr-4"></div>
                  <div>
                    <div className="font-display font-bold text-pizza-dark">{testimonial.name}</div>
                    <div className="text-gray-500 font-body text-sm">Verified Customer</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white fade-on-scroll opacity-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-pizza-dark mb-4">
              Visit Us Today
            </h2>
            <p className="text-xl text-gray-600 font-body">
              We're ready to serve you the best pizza in town
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="text-2xl font-display font-bold text-pizza-dark mb-2">Location</h3>
              <p className="text-gray-600 font-body">123 Italian Street<br/>New York, NY 10001</p>
            </div>

            <div className="p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-2xl font-display font-bold text-pizza-dark mb-2">Phone</h3>
              <p className="text-gray-600 font-body">(555) 123-4567<br/>Open Daily 11AM - 11PM</p>
            </div>

            <div className="p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4">✉️</div>
              <h3 className="text-2xl font-display font-bold text-pizza-dark mb-2">Email</h3>
              <p className="text-gray-600 font-body">hello@pizzahut.com<br/>We reply within 24 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pizza-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-3xl font-display font-bold text-pizza-gold mb-4">Pizza Hut</h3>
              <p className="text-gray-400 font-body">
                Bringing authentic Italian pizza to your table since 1975.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-display font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 font-body">
                <li><a href="#menu" className="text-gray-400 hover:text-pizza-gold transition-colors">Menu</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-pizza-gold transition-colors">About Us</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-pizza-gold transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pizza-gold transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-display font-bold mb-4">Legal</h4>
              <ul className="space-y-2 font-body">
                <li><a href="#" className="text-gray-400 hover:text-pizza-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pizza-gold transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pizza-gold transition-colors">Cookie Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-display font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-pizza-red rounded-full flex items-center justify-center hover:bg-pizza-gold transition-colors">
                  <span className="text-xl">f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-pizza-red rounded-full flex items-center justify-center hover:bg-pizza-gold transition-colors">
                  <span className="text-xl">𝕏</span>
                </a>
                <a href="#" className="w-10 h-10 bg-pizza-red rounded-full flex items-center justify-center hover:bg-pizza-gold transition-colors">
                  <span className="text-xl">in</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 font-body">
              © 2025 Pizza Hut. All rights reserved. Made with ❤️ and 🍕
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
