import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Check, Star, Building, Minus } from 'lucide-react';

const plans = {
  monthly: [
    {
      name: 'Starter',
      price: '$29',
      billing: '/ month',
      description: 'For small cafes and food trucks just getting started.',
      features: [
        'Up to 500 Orders / Month',
        'Digital Menu',
        'QR Code Generation',
        'Basic Analytics',
        'Email Support',
      ],
      isPopular: false,
    },
    {
      name: 'Pro',
      price: '$79',
      billing: '/ month',
      description: 'For growing restaurants that need more power and features.',
      features: [
        'Unlimited Orders',
        'Advanced Menu Management',
        'Real-time Order Dashboard',
        'Sales Analytics',
        'Payment Integration',
        'Priority Support',
      ],
      isPopular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      billing: '',
      description: 'For large chains or franchises with custom requirements.',
      features: [
        'Everything in Pro',
        'Multi-location Management',
        'Custom Branding & Features',
        'Dedicated Account Manager',
        'API Access',
        'On-site Training',
      ],
      isPopular: false,
    },
  ],
  yearly: [
    {
      name: 'Starter',
      price: '$290',
      billing: '/ year',
      description: 'For small cafes and food trucks just getting started.',
      features: [
        'Up to 500 Orders / Month',
        'Digital Menu',
        'QR Code Generation',
        'Basic Analytics',
        'Email Support',
      ],
      isPopular: false,
    },
    {
      name: 'Pro',
      price: '$790',
      billing: '/ year',
      description: 'For growing restaurants that need more power and features.',
      features: [
        'Unlimited Orders',
        'Advanced Menu Management',
        'Real-time Order Dashboard',
        'Sales Analytics',
        'Payment Integration',
        'Priority Support',
      ],
      isPopular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      billing: '',
      description: 'For large chains or franchises with custom requirements.',
      features: [
        'Everything in Pro',
        'Multi-location Management',
        'Custom Branding & Features',
        'Dedicated Account Manager',
        'API Access',
        'On-site Training',
      ],
      isPopular: false,
    },
  ],
};

const faqs = [
  {
    question: "Is there a setup fee?",
    answer: "No, there are absolutely no setup fees on any of our plans. We also offer free support to get your menu and restaurant configured on our platform."
  },
  {
    question: "Can I change my plan later?",
    answer: "Yes, you can upgrade or downgrade your plan at any time from your account dashboard. Changes will be prorated."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, including Visa, Mastercard, and American Express. For Enterprise plans, we also support bank transfers."
  },
  {
    question: "Do I need any special hardware?",
    answer: "No special hardware is required! QRDine works on any modern smartphone, tablet, or computer with a web browser. You can use your existing devices to manage orders."
  }
];

const PricingCard = ({ plan, isYearly }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`relative bg-white p-8 rounded-2xl shadow-lg flex flex-col ${plan.isPopular ? 'border-2 border-red-500' : ''}`}
    >
      {plan.isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          MOST POPULAR
        </div>
      )}
      <div className="flex-grow">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
        <p className="text-gray-600 mb-6">{plan.description}</p>
        <div className="mb-6">
          <span className="text-5xl font-extrabold">{plan.price}</span>
          <span className="text-gray-500">{plan.billing}</span>
        </div>
        <ul className="space-y-4">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8">
        <Button 
          asChild
          className={`w-full ${plan.isPopular ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-900 hover:bg-gray-800'}`}
        >
          <Link to={createPageUrl("Contact")}>
            {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
          </Link>
        </Button>
      </div>
    </motion.div>
  );
};

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const currentPlans = isYearly ? plans.yearly : plans.monthly;

  return (
    <div className="bg-gradient-to-br from-red-50 to-orange-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Simple, <span className="text-red-600">Transparent</span> Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your restaurant. All plans include our core features with no hidden fees.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm font-medium ${!isYearly ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isYearly ? 'bg-red-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${isYearly ? 'text-gray-900' : 'text-gray-500'}`}>
              Yearly
            </span>
            {isYearly && (
              <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                Save 20%
              </span>
            )}
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {currentPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} isYearly={isYearly} />
          ))}
        </div>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about our pricing and plans.
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  aria-expanded={openFaq === index}
                >
                  <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  <Minus 
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      openFaq === index ? 'transform rotate-45' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-white mt-24"
        >
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Restaurant?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of restaurants already using QRDine to streamline their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-white text-red-600 hover:bg-gray-100"
            >
              <Link to={createPageUrl("Contact")}>
                Start Free Trial
              </Link>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10"
            >
              <Link to={createPageUrl("Services")}>
                Learn More
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}