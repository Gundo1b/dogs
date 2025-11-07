import { ArrowRight } from 'lucide-react';

function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-red-50 to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-gray-900 leading-tight">
              Be The Person Your Dog Thinks You Are
            </h2>
            <p className="text-xl text-gray-700">
              Professional dog training and daycare services by Jorandi du Plessis, CertAT COAPE certified trainer.
            </p>
            <p className="text-2xl font-semibold text-red-600">
              Every dog has its day... So book a fun day for your dog!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition shadow-lg"
              >
                Book Now <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-red-600 rounded-lg hover:bg-gray-50 transition border-2 border-red-600"
              >
                Our Services
              </a>
            </div>
          </div>
          <div className="relative">
            <img
              src="/576997898_807031498851757_3774387023593070616_n.jpg"
              alt="Dog Training Flyer"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
