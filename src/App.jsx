import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Calendar, 
  ShieldCheck, 
  Stethoscope, 
  Truck, 
  ChevronRight, 
  Star, 
  Instagram, 
  Facebook, 
  Twitter, 
  Menu, 
  X, 
  ArrowRight,
  Bone,
  Scissors,
  Home,
  Award
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="bg-orange-500 p-2 rounded-lg">
            <Bone className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-gray-800 tracking-tight">Pawsitive</span>
        </div>
        
        <div className="hidden md:flex space-x-8 font-medium text-gray-600">
          <a href="#" className="hover:text-orange-500 transition-colors">Shop</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Services</a>
          <a href="#" className="hover:text-orange-500 transition-colors">About</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Gallery</a>
        </div>

        <div className="hidden md:block">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition-all shadow-lg shadow-orange-200">
            Get Started
          </button>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 p-6 flex flex-col space-y-4 shadow-xl">
          <a href="#" className="text-lg font-medium">Shop</a>
          <a href="#" className="text-lg font-medium">Services</a>
          <a href="#" className="text-lg font-medium">About</a>
          <button className="bg-orange-500 text-white py-3 rounded-xl font-bold">Contact Us</button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-50 rounded-l-[100px] -z-10 hidden lg:block opacity-50"></div>
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 mb-12 lg:mb-0">
          <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-bold mb-6">
            <Star size={14} fill="currentColor" />
            <span>Rated #1 Pet Shop in Town</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
            Everything Your Pet Needs, <span className="text-orange-500">All in One</span> Pawsitive Place.
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-lg">
            Premium nutrition, expert grooming, and high-quality accessories curated specifically for your furry family members.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center transition-all transform hover:scale-105">
              Shop Now <ShoppingBag className="ml-2 w-5 h-5" />
            </button>
            <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-8 py-4 rounded-2xl font-bold text-lg transition-all">
              Book a Service
            </button>
          </div>
          
          <div className="mt-12 flex flex-wrap gap-6">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="text-orange-500 w-5 h-5" />
              <span className="font-medium text-gray-700">Vet Approved</span>
            </div>
            <div className="flex items-center space-x-2">
              <Truck className="text-orange-500 w-5 h-5" />
              <span className="font-medium text-gray-700">Fast Delivery</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="text-orange-500 w-5 h-5" />
              <span className="font-medium text-gray-700">Premium Quality</span>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800" 
              alt="Happy Dog" 
              className="rounded-3xl shadow-2xl"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl z-20 hidden md:block">
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 p-3 rounded-full text-green-600">
                <ShieldCheck size={32} />
              </div>
              <div>
                <p className="font-bold text-gray-800">100% Organic</p>
                <p className="text-sm text-gray-500">Natural ingredients only</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Categories = () => {
  const cats = [
    { name: 'Dog Food', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=400', color: 'bg-blue-50' },
    { name: 'Cat Food', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400', color: 'bg-purple-50' },
    { name: 'Toys', img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=400', color: 'bg-yellow-50' },
    { name: 'Grooming', img: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400', color: 'bg-green-50' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cats.map((cat, i) => (
            <div key={i} className="group cursor-pointer">
              <div className={`${cat.color} rounded-3xl p-6 transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-xl`}>
                <div className="aspect-square overflow-hidden rounded-2xl mb-4">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="text-xl font-bold mb-2">{cat.name}</h3>
                <div className="flex items-center text-orange-500 font-bold group-hover:translate-x-1 transition-transform">
                  Explore <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);
  const images = [
    { url: 'https://images.unsplash.com/photo-1548191265-cc70d3d45ba1?auto=format&fit=crop&q=80&w=400', caption: 'Playtime at the park' },
    { url: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=400', caption: 'Golden Retriever grooming' },
    { url: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=400', caption: 'New arrivals' },
    { url: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=80&w=400', caption: 'Cozy beds' },
    { url: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=400', caption: 'Smiling faces' },
    { url: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=400', caption: 'Kitten care' }
  ];

  return (
    <section className="py-20 bg-[#FAF7F2]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Happy Tails Gallery</h2>
          <p className="text-gray-600">Moments shared by our wonderful community</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div 
              key={i} 
              className="relative aspect-square overflow-hidden rounded-2xl cursor-pointer group"
              onClick={() => setSelectedImg(img)}
            >
              <img src={img.url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-medium">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedImg && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImg(null)}>
          <div className="max-w-3xl w-full text-white text-center">
            <img src={selectedImg.url} className="w-full rounded-2xl mb-4 shadow-2xl" />
            <p className="text-xl">{selectedImg.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};

const Services = () => {
  const services = [
    { title: 'Pet Grooming', desc: 'Expert styling and hygiene for all breeds.', icon: <Scissors className="w-8 h-8" /> },
    { title: 'Health Check', desc: 'Routine wellness exams by certified vets.', icon: <Stethoscope className="w-8 h-8" /> },
    { title: 'Boarding', desc: 'Safe, comfortable home away from home.', icon: <Home className="w-8 h-8" /> },
    { title: 'Training', desc: 'Positive reinforcement behavior classes.', icon: <Award className="w-8 h-8" /> },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Premium Services</h2>
          <p className="text-gray-600">Professional care tailored to your pet's unique needs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div key={i} className="p-8 rounded-3xl border border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-600 mb-6">{s.desc}</p>
              <button className="text-orange-500 font-bold flex items-center hover:translate-x-2 transition-transform">
                Book Now <ChevronRight size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section className="py-20 bg-[#FAF7F2]">
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=800" 
            alt="About Pawsitive" 
            className="rounded-[40px] shadow-2xl"
          />
        </div>
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-bold mb-6">Why Choose Pawsitive?</h2>
          <p className="text-lg text-gray-600 mb-6">
            Founded by a team of dedicated pet lovers, Pawsitive isn't just a store—it's a community. We believe every pet deserves the very best, which is why we hand-select every product on our shelves.
          </p>
          <p className="text-lg text-gray-600 mb-8">
            From nutrition-packed meals to durable toys and professional grooming, we're dedicated to improving the lives of pets and their owners through quality and care.
          </p>
          <ul className="space-y-4">
            {['Premium Products Only', 'Passionate Team of Pet Lovers', '24/7 Friendly Support'].map((item, i) => (
              <li key={i} className="flex items-center space-x-3 text-gray-800 font-semibold">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  <ChevronRight size={14} />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-4xl font-bold mb-16">What Pet Parents Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-orange-50 p-8 rounded-3xl relative">
            <div className="flex justify-center mb-6">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="#F97316" className="text-orange-500" />)}
            </div>
            <p className="text-gray-700 italic mb-8">
              "The grooming service at Pawsitive is exceptional! My Golden Retriever has never looked better. The staff is so gentle and patient."
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
              </div>
              <div className="text-left">
                <p className="font-bold">Sarah Jenkins</p>
                <p className="text-sm text-gray-500">Dog Mom</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Newsletter = () => (
  <section className="py-20">
    <div className="container mx-auto px-6">
      <div className="bg-gradient-to-r from-orange-400 to-orange-600 rounded-[40px] p-12 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-4">Join the Pawsitive Family</h2>
          <p className="text-orange-50 text-lg mb-10 max-w-2xl mx-auto">
            Subscribe to our newsletter and get 15% off your first purchase plus weekly pet care tips.
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-6 py-4 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
            <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-gray-800 transition-colors shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-300 rounded-full opacity-30"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-300 rounded-full opacity-30"></div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 pt-20 pb-24 lg:pb-10">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center space-x-2 mb-6 text-white">
            <Bone className="text-orange-500 w-8 h-8" />
            <span className="text-2xl font-bold">Pawsitive</span>
          </div>
          <p className="mb-6 leading-relaxed">
            Your neighborhood pet shop dedicated to providing the highest quality products and services for your beloved companions.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 hover:text-white transition-all"><Instagram size={20} /></a>
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 hover:text-white transition-all"><Facebook size={20} /></a>
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 hover:text-white transition-all"><Twitter size={20} /></a>
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-orange-500 transition-colors">Our Shop</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Services</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Support</h4>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-orange-500 transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Store Locator</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <span className="text-orange-500">📍</span>
              <span>123 Pet Lane, Paws City</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="text-orange-500">📞</span>
              <span>(555) 123-4567</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="text-orange-500">✉️</span>
              <span>hello@pawsitive.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-sm">
        <p>© 2024 Pawsitive Pet Shop. All rights reserved.</p>
      </div>
    </div>
    
    {/* Mobile Sticky Bar */}
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t p-4 flex gap-4 z-50">
      <button className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-xl shadow-lg">Shop Now</button>
      <button className="flex-1 border-2 border-orange-500 text-orange-500 font-bold py-3 rounded-xl">Book Service</button>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-gray-900">
      <Navbar />
      <Hero />
      <Categories />
      <Gallery />
      <Services />
      <About />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}