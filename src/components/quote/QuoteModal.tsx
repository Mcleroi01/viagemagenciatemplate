import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal, Button } from '../ui';
import { quotesService } from '../../lib/services/quotes';
import type { Quote } from '../../lib/supabase';

const quoteSchema = z.object({
  first_name: z.string().min(2, 'First name is required'),
  last_name: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  country_from: z.string().min(2, 'Origin country is required'),
  country_to: z.string().min(2, 'Destination country is required'),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
  budget_range: z.string().optional(),
  services: z.array(z.string()).default([]),
  notes: z.string().optional(),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const steps = ['personal', 'travel', 'services', 'review'];

const serviceOptions = [
  'visa-assistance',
  'flight-booking',
  'travel-insurance',
  'document-assistance',
  'accommodation',
  'airport-transfer'
];

const budgetRanges = [
  'under-500',
  '500-1000',
  '1000-2000',
  '2000-5000',
  'over-5000'
];

export function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      services: []
    }
  });

  const watchedServices = watch('services') || [];

  const handleServiceToggle = (service: string) => {
    const currentServices = watchedServices;
    const newServices = currentServices.includes(service)
      ? currentServices.filter(s => s !== service)
      : [...currentServices, service];
    setValue('services', newServices);
  };

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true);
    try {
      const refCode = await quotesService.create(data as Quote);
      setRefCode(refCode);
      setCurrentStep(steps.length); // Move to success step
    } catch (error) {
      console.error('Failed to submit quote:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setCurrentStep(0);
    setRefCode(null);
    reset();
    onClose();
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    if (refCode) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {t('quote.success.title')}
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-2">
            {t('quote.success.message', { refCode })}
          </p>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            {t('quote.success.description')}
          </p>
          <Button onClick={handleClose}>
            {t('common.close')}
          </Button>
        </motion.div>
      );
    }

    switch (currentStep) {
      case 0: // Personal Info
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('quote.form.firstName')}
                </label>
                <input
                  {...register('first_name')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.first_name && (
                  <p className="text-red-500 text-sm mt-1">{errors.first_name.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('quote.form.lastName')}
                </label>
                <input
                  {...register('last_name')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.last_name && (
                  <p className="text-red-500 text-sm mt-1">{errors.last_name.message}</p>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('quote.form.email')}
              </label>
              <input
                type="email"
                {...register('email')}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('quote.form.phone')}
              </label>
              <input
                type="tel"
                {...register('phone')}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case 1: // Travel Details
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('quote.form.countryFrom')}
                </label>
                <input
                  {...register('country_from')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.country_from && (
                  <p className="text-red-500 text-sm mt-1">{errors.country_from.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('quote.form.countryTo')}
                </label>
                <input
                  {...register('country_to')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.country_to && (
                  <p className="text-red-500 text-sm mt-1">{errors.country_to.message}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('quote.form.startDate')}
                </label>
                <input
                  type="date"
                  {...register('start_date')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('quote.form.endDate')}
                </label>
                <input
                  type="date"
                  {...register('end_date')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('quote.form.budget')}
              </label>
              <select
                {...register('budget_range')}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select budget range</option>
                {budgetRanges.map(range => (
                  <option key={range} value={range}>
                    {range.replace('-', ' - ').replace('under', 'Under $').replace('over', 'Over $')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );

      case 2: // Services
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                {t('quote.form.services')}
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {serviceOptions.map(service => (
                  <label
                    key={service}
                    className="flex items-center p-4 rounded-xl border border-gray-300 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={watchedServices.includes(service)}
                      onChange={() => handleServiceToggle(service)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="ml-3 text-gray-700 dark:text-gray-300">
                      {service.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('quote.form.notes')}
              </label>
              <textarea
                {...register('notes')}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Any additional information or special requests..."
              />
            </div>
          </div>
        );

      case 3: // Review
        const formData = watch();
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Review Your Information
            </h3>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 space-y-4">
              <div>
                <strong className="text-gray-900 dark:text-white">Name:</strong>
                <span className="ml-2 text-gray-600 dark:text-gray-300">
                  {formData.first_name} {formData.last_name}
                </span>
              </div>
              <div>
                <strong className="text-gray-900 dark:text-white">Email:</strong>
                <span className="ml-2 text-gray-600 dark:text-gray-300">{formData.email}</span>
              </div>
              <div>
                <strong className="text-gray-900 dark:text-white">Route:</strong>
                <span className="ml-2 text-gray-600 dark:text-gray-300">
                  {formData.country_from} → {formData.country_to}
                </span>
              </div>
              {formData.start_date && (
                <div>
                  <strong className="text-gray-900 dark:text-white">Travel Dates:</strong>
                  <span className="ml-2 text-gray-600 dark:text-gray-300">
                    {formData.start_date} to {formData.end_date || 'TBD'}
                  </span>
                </div>
              )}
              {formData.services && formData.services.length > 0 && (
                <div>
                  <strong className="text-gray-900 dark:text-white">Services:</strong>
                  <div className="ml-2 mt-1">
                    {formData.services.map(service => (
                      <span key={service} className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-lg text-sm mr-2 mb-1">
                        {service.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={refCode ? '' : t('quote.title')}
      size="lg"
    >
      {!refCode && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div
                key={step}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStep
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {index + 1}
                </div>
                <span className={`ml-2 text-sm ${
                  index <= currentStep
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {t(`quote.steps.${step}`)}
                </span>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    index < currentStep ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        {renderStepContent()}

        {!refCode && (
          <div className="flex justify-between mt-8">
            <Button
              type="button"
              variant="ghost"
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              {t('quote.form.previous')}
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button type="button" onClick={nextStep}>
                {t('quote.form.next')}
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? t('common.loading') : t('quote.form.submit')}
              </Button>
            )}
          </div>
        )}
      </form>
    </Modal>
  );
}