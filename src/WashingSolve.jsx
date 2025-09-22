import React, { useState } from 'react';
import { Phone, MessageCircle, Wrench, Clock, Shield, CheckCircle, Star, MapPin, Mail, ChevronDown, ChevronUp } from 'lucide-react';

const WashingSolve = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const phoneNumber = "+6500880088";
  const whatsappLink = `https://wa.me/6500880088?text=Hello,%20I%20need%20washing%20machine%20repair%20service.`;

  const brands = [
    'Samsung', 'LG', 'Panasonic', 'Electrolux', 'Bosch', 'Whirlpool', 
    'Haier', 'Midea', 'Sharp', 'Toshiba', 'Hitachi', 'Fisher & Paykel'
  ];

  const commonProblems = [
    'Machine not starting or powering on',
    'Water not draining properly',
    'Water leaking from the machine',
    'Drum not spinning or rotating',
    'Error codes displaying on screen',
    'Machine not filling with water',
    'Clothes coming out too wet',
    'Unusual vibrations or shaking',
    'Door/lid not opening or closing',
    'Detergent dispenser issues',
    'Machine stopping mid-cycle',
    'Door Latch broken'
  ];

  const faqs = [
    {
      question: "How quickly can you service my washing machine?",
      answer: "We offer same-day service for most areas in Singapore. Our technicians can usually arrive within 2-4 hours of your call during business hours."
    },
    {
      question: "What are your service charges?",
      answer: "Our service charges range from $65 to $160, depending on the washing machine condition and the specific problem. Most common issues are resolved within this price range."
    },
    {
      question: "Do you service all washing machine brands?",
      answer: "Yes, our experienced technicians can service all major washing machine brands including Samsung, LG, Bosch, Electrolux, and many others. We service all brands available in Singapore."
    },
    {
      question: "What areas in Singapore do you cover?",
      answer: "We provide washing machine repair services across all areas in Singapore including HDB flats, condominiums, and landed properties. Our technicians are familiar with all neighborhoods."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, PayNow, bank transfer, and all major credit cards for your convenience. Payment is due upon completion of the repair service."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Sticky Header */}
      <header className="bg-slate-900 shadow-xl sticky top-0 z-50 border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-3.5 justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Wrench className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">WashingSolve  SG</h1>
                <p className="text-sm text-gray-300">Professional Service</p>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="flex space-x-3">
              <a 
                href={`tel:${phoneNumber}`} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors font-semibold"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors font-semibold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 py-20 border-b border-gray-700">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 text-white">
            Professional Washing Machine Repair Service in Singapore
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            Fast, reliable, and affordable washing machine repair service across Singapore. 
            Our experienced technicians provide same-day service with transparent pricing and no hidden fees.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
            <a 
              href={`tel:${phoneNumber}`} 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center space-x-2"
            >
              <Phone className="h-5 w-5" />
              <span>+65 0088 0088</span>
            </a>
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center space-x-2"
            >
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
          <p className="text-gray-400">Available 7 days a week • Same-day service • All areas in Singapore</p>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-16 bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Why Choose Our Service</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-700 p-8 rounded-lg shadow-lg text-center border border-gray-600">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Same-Day Service</h3>
              <p className="text-gray-300">Quick response time with same-day service available. We understand the urgency of getting your washing machine working again.</p>
            </div>
            <div className="bg-gray-700 p-8 rounded-lg shadow-lg text-center border border-gray-600">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">No Hidden Fees</h3>
              <p className="text-gray-300">Transparent pricing with no surprise charges. We provide upfront pricing and get your approval before starting any work.</p>
            </div>
            <div className="bg-gray-700 p-8 rounded-lg shadow-lg text-center border border-gray-600">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Expert Technicians</h3>
              <p className="text-gray-300">Our certified technicians have years of experience and are trained to handle all washing machine brands and models.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Affordable Pricing Section */}
      <section className="py-16 bg-gray-900 border-b border-gray-700">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8 text-white">Affordable Pricing</h2>
            <div className="text-center mb-12">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-8 rounded-lg inline-block">
                <h3 className="text-3xl font-bold mb-2">$65 – $160</h3>
                <p className="text-lg">Most washing machine repairs</p>
              </div>
              <p className="text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
                Pricing depends on the washing machine condition and problem. Most issues are solved within this price range.
              </p>
            </div>
            
            <div className="bg-gray-800 p-8 rounded-lg border border-gray-600">
              <h3 className="text-2xl font-bold mb-6 text-white">Common Problems We Fix:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {commonProblems.map((problem, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-300">{problem}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-blue-900 border border-blue-700 rounded-lg">
                <p className="text-blue-200 text-center font-semibold">
                  <em>If your issue is not listed, please call us at +65 0088 0088</em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands We Cover */}
      <section className="py-16 bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8 text-white">Brands We Service</h2>
          <p className="text-center text-gray-300 mb-8 text-lg">
            Our certified technicians are experienced with all major washing machine brands
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-8">
            {brands.map((brand, index) => (
              <div key={index} className="bg-gray-700 border border-gray-600 rounded-lg p-4 text-center hover:border-blue-500 transition-colors">
                <h3 className="font-bold text-gray-200">{brand}</h3>
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-green-400 font-semibold text-lg">
              <em>We service all other brands as well</em>
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-900 border-b border-gray-700">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Why Choose WashingSolve  SG?</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-white">6+ Years Experience</h3>
                    <p className="text-gray-300">Our team has over 6 years of combined experience in washing machine repair and maintenance across Singapore.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-white">Transparent Pricing</h3>
                    <p className="text-gray-300">No hidden fees or surprise charges. We provide upfront pricing and get your approval before starting any work.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-white">Genuine Parts Only</h3>
                    <p className="text-gray-300">We use only original manufacturer parts to ensure the longevity and reliability of your washing machine.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-white">Service Across All of Singapore</h3>
                    <p className="text-gray-300">We provide washing machine repair services in all areas of Singapore with fast response times and professional service.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="mb-4">
                <button
                  className="w-full text-left bg-gray-700 border border-gray-600 rounded-lg p-6 hover:bg-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg pr-8 text-white">{faq.question}</h3>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </button>
                {openFaq === index && (
                  <div className="bg-gray-600 border-l border-r border-b border-gray-500 rounded-b-lg p-6">
                    <p className="text-gray-300">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <Wrench className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">WashingSolve  SG</h3>
                  <p className="text-gray-400">Professional Washing Machine Service</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6">
                We are Singapore's trusted washing machine repair service provider, 
                offering fast, reliable, and affordable solutions for all your washing machine problems.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 text-blue-400" />
                  <div>
                    <p className="font-bold text-white">Phone</p>
                    <p className="text-gray-300">+65 0088 0088</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <MessageCircle className="h-6 w-6 text-green-400" />
                  <div>
                    <p className="font-bold text-white">WhatsApp</p>
                    <p className="text-gray-300">+65 0088 0088</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="h-6 w-6 text-red-400" />
                  <div>
                    <p className="font-bold text-white">Email</p>
                    <p className="text-gray-300">info@WashingSolve sg.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="h-6 w-6 text-purple-400" />
                  <div>
                    <p className="font-bold text-white">Service Area</p>
                    <p className="text-gray-300">All areas in Singapore</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex space-x-4">
                <a 
                  href={`tel:${phoneNumber}`} 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold transition-colors flex items-center space-x-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a 
                  href={whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold transition-colors flex items-center space-x-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">© 2025 WashingSolve  SG. All rights reserved. | Licensed & Insured Service Provider</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WashingSolve;