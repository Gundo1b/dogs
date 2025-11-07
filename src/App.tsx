import { Phone, Mail, MapPin, Clock, Bone, Heart, Trophy, Users } from 'lucide-react';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                <Bone className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">4U K9 Training Centre</h1>
                <p className="text-sm text-gray-600">CertAT COAPE Certified</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-red-600 transition">Home</a>
              <a href="#services" className="text-gray-700 hover:text-red-600 transition">Services</a>
              <a href="#about" className="text-gray-700 hover:text-red-600 transition">About</a>
              <a href="#contact" className="text-gray-700 hover:text-red-600 transition">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>

      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">4U K9 Training Centre</h3>
              <p className="text-gray-400">Professional dog training and daycare services in Witbank.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-400">
                <p className="flex items-center"><Phone className="w-4 h-4 mr-2" /> 012 255 7494</p>
                <p className="flex items-center"><Mail className="w-4 h-4 mr-2" /> jorandiduplessis@gmail.com</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Location</h3>
              <p className="text-gray-400">Stand 3818, Springbok Street<br />Dixon AH, Witbank, 1034</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 4U K9 Training Centre. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
