import { Award, Heart, Shield, Star } from 'lucide-react';

function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose 4U K9?</h2>
          <p className="text-xl text-gray-600">Professional, certified, and passionate about dogs</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">CertAT COAPE Certified</h3>
            <p className="text-gray-600">Professionally certified dog trainer with recognized qualifications</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Passionate Care</h3>
            <p className="text-gray-600">We treat every dog as if they were our own, with love and attention</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Safe Environment</h3>
            <p className="text-gray-600">Secure, supervised facilities with plenty of space to play</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Proven Results</h3>
            <p className="text-gray-600">Happy dogs and satisfied owners throughout Witbank</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-12 text-white text-center shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">Meet Jorandi du Plessis</h3>
          <p className="text-lg mb-6 max-w-3xl mx-auto">
            As a CertAT COAPE certified dog trainer, I'm dedicated to helping dogs and their owners build strong, positive relationships. With years of experience and a genuine love for animals, I provide professional training and care that makes a real difference.
          </p>
          <p className="text-xl font-semibold italic">
            "Be the person your dog thinks you are."
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
