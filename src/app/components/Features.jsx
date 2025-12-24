'use client';

import { useState } from 'react';
import { FaRocket, FaShieldAlt, FaBolt, FaChartLine } from 'react-icons/fa';

const Features = () => {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      icon: <FaRocket className="h-6 w-6" />,
      title: 'Lightning Fast',
      description: 'Optimized for performance with near-instant load times.',
      details: 'Our applications are built with performance in mind, leveraging modern optimization techniques.',
    },
    {
      icon: <FaShieldAlt className="h-6 w-6" />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee.',
      details: 'We implement best practices for security and reliability across all our projects.',
    },
    {
      icon: <FaBolt className="h-6 w-6" />,
      title: 'Scalable',
      description: 'Grow seamlessly with your business needs.',
      details: 'Our architecture is designed to scale effortlessly with your growing user base.',
    },
    {
      icon: <FaChartLine className="h-6 w-6" />,
      title: 'Analytics Ready',
      description: 'Built-in analytics and monitoring capabilities.',
      details: 'Track user behavior and application performance with integrated analytics.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
              Features
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose Our Platform
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We combine cutting-edge technology with best practices to deliver exceptional results.
            </p>

            <div className="mt-8 space-y-6">
              {features.map((feature, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`flex w-full items-start space-x-4 rounded-2xl p-6 text-left transition-all ${
                    activeTab === index
                      ? 'border-2 border-blue-500 bg-white shadow-lg'
                      : 'border border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`flex-shrink-0 rounded-xl p-3 ${
                      activeTab === index
                        ? 'bg-gradient-to-br from-blue-500 to-purple-500 text-white'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                    <p className="mt-1 text-gray-600">{feature.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="sticky top-24 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 p-8 text-white shadow-2xl">
              <div className="mb-6">
                <div className="inline-flex items-center rounded-full bg-white/20 px-4 py-2">
                  {features[activeTab].icon}
                  <span className="ml-2 font-semibold">{features[activeTab].title}</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold">{features[activeTab].title}</h3>
              <p className="mt-4 text-blue-100">{features[activeTab].details}</p>
              
              <div className="mt-8 rounded-2xl bg-white/10 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Performance Score</span>
                  <span className="font-bold">98%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/20">
                  <div className="h-full w-11/12 rounded-full bg-white"></div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/10 p-4">
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm text-blue-100">Support</div>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-sm text-blue-100">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;