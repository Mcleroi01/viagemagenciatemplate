import { motion } from 'framer-motion';
import { FileText, Plane, Shield, ClipboardCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useServices } from '../hooks/useServices';

const iconMap = {
  'file-text': FileText,
  'plane': Plane,
  'shield': Shield,
  'clipboard-check': ClipboardCheck,
};

export function Services() {
  const { t } = useTranslation();
  const { services, loading, error } = useServices();

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t('services.title')}
            </h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-300 dark:bg-gray-700 h-64 rounded-2xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>
            {t('common.retry')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 relative"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mb-4">
            {t('services.title')}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('services.subtitle', 'Des services complets pour un voyage sans souci')}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.08, delayChildren: 0.15 }
            }
          }}
          initial="hidden"
          animate="show"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] || FileText;
            
            return (
              <motion.div
                key={service.id}
                variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
              >
                <Card className="p-8 h-full border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-start gap-5">
                    <motion.div
                      whileHover={{ scale: 1.06, rotate: 3 }}
                      className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/40 dark:to-indigo-900/40 border border-blue-200/60 dark:border-blue-800/40"
                    >
                      <Icon className="w-8 h-8 text-blue-700 dark:text-blue-300" />
                    </motion.div>
                    
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                        {service.name}
                      </h3>
                      
                      {service.short_desc && (
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {service.short_desc}
                        </p>
                      )}
                      
                      {service.long_desc && (
                        <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                          {service.long_desc}
                        </p>
                      )}
                      
                      <Button variant="outline">
                        {t('services.learnMore')}
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Service Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {t('services.helpTitle', 'Besoin d\'aide pour choisir ?')}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                {t('services.helpSubtitle', 'Nos experts sont là pour vous aider à sélectionner les services adaptés à votre voyage. Contactez-nous pour des recommandations personnalisées.')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">
                  {t('services.ctaConsult', 'Obtenir une consultation gratuite')}
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  as="a"
                  href="https://wa.me/244900000000"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('services.ctaWhatsApp', 'Nous écrire sur WhatsApp')}
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}