import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Accordion } from '../components/ui/Accordion';
import { useFAQs } from '../hooks/useFAQs';

export function FAQ() {
  const { t } = useTranslation();
  const { faqs, loading, error } = useFAQs();

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mb-4">
              {t('faq.title')}
            </h1>
          </div>
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-300 dark:bg-gray-700 h-16 rounded-2xl"></div>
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
        </div>
      </div>
    );
  }

  const accordionItems = faqs.map(faq => ({
    title: faq.question,
    content: <div className="prose dark:prose-invert max-w-none">{faq.answer}</div>
  }));

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mb-4">
            {t('faq.title')}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('faq.subtitle', 'Trouvez des réponses aux questions les plus fréquentes sur nos services de voyage')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion items={accordionItems} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border border-blue-100 dark:border-blue-900/40">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {t('faq.stillHaveQuestions.title', 'Vous avez encore des questions ?')}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {t('faq.stillHaveQuestions.desc', 'Nos experts sont là pour vous aider pour toute question.')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 transition-colors duration-200 shadow"
              >
                {t('faq.ctaContact', 'Nous contacter')}
              </a>
              <a
                href="https://wa.me/244900000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-2xl font-medium hover:bg-green-700 transition-colors duration-200 shadow"
              >
                {t('faq.ctaWhatsApp', 'Support WhatsApp')}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}