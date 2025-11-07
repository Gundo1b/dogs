import { GraduationCap, Clock, MapPin, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

function Services() {
  const [formData, setFormData] = useState({
    dog_name: '',
    owner_name: '',
    email: '',
    phone: '',
    booking_date: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('bookings')
        .insert([formData]);

      if (error) throw error;
      setSubmitted(true);
      setFormData({
        dog_name: '',
        owner_name: '',
        email: '',
        phone: '',
        booking_date: '',
        notes: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Booking error:', error);
      alert('Error submitting booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">4U K9 Training</h2>
          <p className="text-xl text-gray-600">Puppy School - Professional Dog Training</p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 shadow-lg border-2 border-red-200 mb-12">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 ml-4">Puppy School</h3>
          </div>

          <p className="text-gray-700 mb-6 text-lg">
            Teach your new (and even old) dog new tricks by letting your dog attend our <strong className="text-red-600">PUPPY SCHOOL!</strong>
          </p>

          <div className="bg-white rounded-lg p-6 mb-6">
            <p className="text-gray-700 mb-4">
              Dogs attending Puppy School receive professional obedience training done by a <strong>COAPE certified</strong> dog trainer.
            </p>
            <p className="text-gray-700">
              Owners are required to schedule a private lesson to catch up on their own training with the dog at home.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Clock className="w-5 h-5 text-red-600 mr-2" />
                <h4 className="font-bold text-lg">Training Hours</h4>
              </div>
              <p className="text-gray-700">Mondays - Fridays<br />8:00 AM - 5:00 PM</p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center mb-4">
                <MapPin className="w-5 h-5 text-red-600 mr-2" />
                <h4 className="font-bold text-lg">Location</h4>
              </div>
              <p className="text-gray-700">
                Stand 3818<br />
                Springbok Street<br />
                Dixon AH, Witbank, 1034
              </p>
            </div>
          </div>

          <div className="bg-red-600 text-white rounded-lg p-6">
            <h4 className="font-bold text-lg mb-3">What You'll Learn:</h4>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                Basic obedience commands
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                Socialization with other dogs
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                Positive reinforcement techniques
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                Problem behavior solutions
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                Building trust and bonding
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Book Your Dog's Training</h3>

          {submitted && (
            <div className="mb-6 p-4 bg-green-100 border-l-4 border-green-600 rounded-lg flex items-start">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-green-900">Booking Submitted!</h4>
                <p className="text-green-800">We'll contact you soon to confirm your booking.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="dog_name" className="block text-sm font-medium text-gray-700 mb-1">
                  Dog's Name *
                </label>
                <input
                  type="text"
                  id="dog_name"
                  name="dog_name"
                  required
                  value={formData.dog_name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                  placeholder="Max"
                />
              </div>
              <div>
                <label htmlFor="owner_name" className="block text-sm font-medium text-gray-700 mb-1">
                  Owner's Name *
                </label>
                <input
                  type="text"
                  id="owner_name"
                  name="owner_name"
                  required
                  value={formData.owner_name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                  placeholder="012 345 6789"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking_date" className="block text-sm font-medium text-gray-700 mb-1">
                Preferred Start Date *
              </label>
              <input
                type="date"
                id="booking_date"
                name="booking_date"
                required
                value={formData.booking_date}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                Additional Notes (Dog's age, breed, behavior notes)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                placeholder="Tell us about your dog..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Book Training Session'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Services;
