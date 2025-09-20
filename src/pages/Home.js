
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Button } from "../components/ui/button";
import { 
  ArrowRight,
  Zap,
  Smartphone,
  BarChart2,
  QrCode
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    {
      icon: QrCode,
      title: "Scan to Order",
      description: "Your Menu, Instantly",
      gradient: "from-red-500 to-red-600"
    },
    {
      icon: Smartphone,
      title: "Seamless Ordering",
      description: "Browse and order with ease from any device",
      gradient: "from-red-600 to-red-700"
    },
    {
      icon: Zap,
      title: "Instant Updates",
      description: "Real-time order tracking and notifications",
      gradient: "from-red-500 to-red-600"
    },
    {
      icon: BarChart2,
      title: "Sales Analytics",
      description: "Data-driven insights for your business",
      gradient: "from-red-600 to-red-700"
    }
  ];


  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden bg-gray-900 text-white flex flex-col justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 ken-burns"
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop')"}}
      ></div>
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-center lg:text-left"
          >
            <motion.div 
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-medium"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Zap className="w-4 h-4 text-red-400" />
              The Future of Dining is Here
            </motion.div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight">
              Elevate Your Restaurant with{" "}
              <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
                QR Dine
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-lg mx-auto lg:mx-0">
              Transform your tables into ordering hubs. A seamless, modern, and efficient QR code ordering system for restaurants of all sizes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                asChild
                size="lg"
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-lg shadow-red-600/20 px-8 py-4 text-lg font-semibold min-w-[180px] group"
              >
                <Link to={createPageUrl("Pricing")} className="flex items-center justify-center gap-2">
                  View Pricing
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button 
                asChild
                variant="outline" 
                size="lg"
                className="px-8 py-4 text-lg border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white"
              >
                <Link to={createPageUrl("Services")}>
                  Our Services
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Features Section */}
          <motion.div 
            className="relative mt-24 max-w-6xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Main Feature Card */}
            <motion.div 
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 mb-12 max-w-xl mx-auto"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                  <QrCode className="w-8 h-8 text-white"/>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">Scan to Order</h2>
                  <p className="text-gray-300">Your Menu, Instantly</p>
                </div>
              </div>
              <div className="w-full h-2 bg-gray-600/50 rounded-full">
                <div className="w-3/4 h-2 bg-gradient-to-r from-red-500 to-red-600 rounded-full"></div>
              </div>
            </motion.div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.slice(1).map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                    <feature.icon className="w-6 h-6 text-white"/>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-300">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
