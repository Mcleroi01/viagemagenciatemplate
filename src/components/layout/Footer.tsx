import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-blue-600 rounded-xl">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">SkyTravel</span>
            </div>
            <p className="text-gray-400 text-sm">
              Your trusted partner for seamless travel experiences. Professional visa assistance, flight booking, and 24/7 support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/destinations" className="block text-gray-400 hover:text-white transition-colors">
                {t('nav.destinations')}
              </Link>
              <Link to="/services" className="block text-gray-400 hover:text-white transition-colors">
                {t('nav.services')}
              </Link>
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors">
                {t('nav.about')}
              </Link>
              <Link to="/faq" className="block text-gray-400 hover:text-white transition-colors">
                {t('nav.faq')}
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <p>Visa Assistance</p>
              <p>Flight Booking</p>
              <p>Travel Insurance</p>
              <p>Document Support</p>
              <p>24/7 WhatsApp Support</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('contact.title')}</h3>
            <div className="space-y-3 text-gray-400 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Rua da Missão, Luanda, Angola</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+244 900 000 000</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@skytravel.ao</span>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Mon-Fri: 8:00 AM - 6:00 PM</p>
                  <p>Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 SkyTravel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}