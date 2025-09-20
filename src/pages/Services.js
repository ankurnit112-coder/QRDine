import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import {
  QrCode,
  Smartphone,
  LayoutDashboard,
  BarChart2,
  CreditCard,
  Palette,
  ArrowRight,
  ScanLine,
  Utensils,
  CheckCircle
} from 'lucide-react';

const services = [
  {
    icon: QrCode,
    title: 'Dynamic QR Code Ordering',
    description: 'Generate unique QR codes for each table. Customers scan with their phone to instantly access your digital menu.',
    color: 'from-red-500 to-red-600',
    delay: 0.2
  },
  {
    icon: Smartphone,
    title: 'Digital Menu Management',
    description: 'Easily create, update, and manage your menu in real-time. Add images, descriptions, and track inventory.',
    color: 'from-red-600 to-red-700',
    delay: 0.3
  },
  {
    icon: LayoutDashboard,
    title: 'Real-Time Order Dashboard',
    description: 'Live dashboard for your kitchen to manage orders instantly. Track status from received to served.',
    color: 'from-red-500 to-red-600',
    delay: 0.4
  },
  {
    icon: BarChart2,
    title: 'Sales Analytics',
    description: 'Get insights into sales trends, popular items, and peak hours. Make data-driven decisions for your business.',
    color: 'from-red-600 to-red-700',
    delay: 0.5
  },
  {
    icon: CreditCard,
    title: 'Integrated Payments',
    description: 'Let customers pay directly from their phones. We support all major credit cards for smooth checkout.',
    color: 'from-red-500 to-red-600',
    delay: 0.6
  },
  {
    icon: Palette,
    title: 'Custom Branding',
    description: 'Customize your digital menu with your branding for a consistent and professional experience.',
    color: 'from-red-600 to-red-700',
    delay: 0.7
  },
];

export default function ServicesPage() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-gray-900 text-white">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 ken-burns"
        style={{backgroundImage: "url('/images/hero-bg.svg')"}}
      ></div>
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <QrCode className="w-4 h-4 text-red-400" />
            Our Services
          </motion.div>
          
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6">
            Transform Your Restaurant with{" "}
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              Smart Solutions
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything your restaurant needs to embrace the future of dining. We provide a complete, end-to-end solution.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: service.delay }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-xl hover:bg-white/20 transition-all duration-300 flex flex-col group"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-300 flex-grow">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <section className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
              Simple as <span className="text-red-400">1-2-3</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Our streamlined process makes it effortless for your customers to order.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 text-center relative max-w-5xl mx-auto">
            <div 
              className="hidden md:block absolute top-1/2 left-1/2 w-[80%] h-0.5 -translate-y-1/2 -translate-x-1/2 bg-red-500/20"
              style={{ zIndex: 0 }}
            />

            {[
              { icon: ScanLine, title: "1. Scan", desc: "Customer scans the QR code on their table with their smartphone camera." },
              { icon: Utensils, title: "2. Order", desc: "They browse your digital menu, select items, and submit their order directly." },
              { icon: CheckCircle, title: "3. Enjoy", desc: "Your kitchen receives the order instantly. Food is prepared and served faster." }
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-2xl shadow-lg hover:bg-white/20 hover:border-white/30 transition-all duration-300 group"
                style={{ zIndex: 1 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-red-400 transition-colors duration-300">{step.title}</h3>
                <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <motion.div
            className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-xl shadow-red-500/20"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4 w-32 h-32 border border-white/20 rounded-full"></div>
              <div className="absolute bottom-4 left-4 w-24 h-24 border border-white/20 rounded-full"></div>
            </div>
            
            <div className="relative z-10 text-center max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Ready to Transform Your Restaurant?
              </h2>
              <p className="text-lg sm:text-xl mb-8 text-red-100 max-w-2xl mx-auto">
                Join thousands of restaurants already using QRDine to provide faster, 
                more efficient service to their customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  asChild
                  size="lg"
                  className="bg-white text-red-600 hover:bg-red-50 shadow-xl min-w-[180px] group"
                >
                  <Link to="/pricing" className="flex items-center justify-center gap-2">
                    View Pricing
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button 
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm min-w-[180px]"
                >
                  <Link to="/contact" className="flex items-center justify-center">
                    Get Demo
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}