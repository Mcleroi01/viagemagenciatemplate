import { useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { FileText, Plane, ClipboardCheck, Globe, Shield, Headset } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';

const uspData = [
  {
    key: 'visa',
    icon: FileText,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/10'
  },
  {
    key: 'flights',
    icon: Plane,
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-900/10'
  },
  {
    key: 'documents',
    icon: ClipboardCheck,
    color: 'from-violet-500 to-violet-600',
    bgColor: 'bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-900/30 dark:to-violet-900/10'
  },
  {
    key: 'support',
    icon: Headset,
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-900/10'
  },
  {
    key: 'coverage',
    icon: Globe,
    color: 'from-rose-500 to-rose-600',
    bgColor: 'bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-900/30 dark:to-rose-900/10'
  },
  {
    key: 'security',
    icon: Shield,
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-900/10'
  }
];

export function USPCards() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-20"
        >
          <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-full">
            {t('usp.subtitle', 'Why Choose Us')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            {t('usp.title', 'Your Journey, Our Priority')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('usp.description', 'We provide comprehensive travel services to make your journey smooth and memorable')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {uspData.map((usp) => {
            const Icon = usp.icon;
            return (
              <motion.div
                key={usp.key}
                variants={item}
                whileHover={{ y: -5, transition: { type: 'spring', stiffness: 300 } }}
                className="group"
              >
                <Card className="h-full p-0 overflow-hidden transition-all duration-300 group-hover:shadow-xl dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50">
                  <div className={`h-2 ${usp.bgColor}`}></div>
                  <div className="p-8">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-r ${usp.color} text-white shadow-lg`}
                    >
                      <Icon className="w-7 h-7" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      {t(`usp.${usp.key}.title`, usp.key.charAt(0).toUpperCase() + usp.key.slice(1))}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                      {t(`usp.${usp.key}.description`, 'Comprehensive service for all your travel needs')}
                    </p>
                    <div className="flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform duration-200">
                      {t('common.learnMore', 'Learn more')}
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}