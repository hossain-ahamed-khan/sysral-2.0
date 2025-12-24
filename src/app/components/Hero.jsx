'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className={`space-y-8 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                Modern Digital Solutions
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Build Scalable & Professional{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Digital Experiences
                </span>
              </h1>
              <p className="text-lg text-gray-600">
                We create cutting-edge web applications that drive business growth. Our solutions are scalable, 
                maintainable, and built with the latest technologies.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contact"
                className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 text-center text-lg font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-105"
              >
                Start Your Project
              </Link>
              <Link
                href="#services"
                className="rounded-lg border border-gray-300 bg-white px-8 py-4 text-center text-lg font-semibold text-gray-700 transition-all hover:border-gray-400"
              >
                View Services
              </Link>
            </div>

            <div className="flex items-center space-x-6 pt-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-purple-400"
                    style={{ animationDelay: `${i * 100}ms` }}
                  />
                ))}
              </div>
              <div>
                <p className="font-semibold text-gray-900">Trusted by 500+ companies</p>
                <p className="text-sm text-gray-600">Worldwide client satisfaction</p>
              </div>
            </div>
          </div>

          <div className={`relative transition-all duration-700 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="relative h-full min-h-[400px] rounded-3xl bg-gradient-to-br from-blue-50 to-purple-50 p-8 shadow-2xl">
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-20 blur-3xl" />
              <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-20 blur-3xl" />
              
              <div className="grid h-full grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl bg-white p-6 shadow-lg">
                    <div className="h-2 w-12 rounded-full bg-blue-500" />
                    <div className="mt-4 h-2 w-20 rounded-full bg-gray-300" />
                    <div className="mt-2 h-2 w-16 rounded-full bg-gray-200" />
                  </div>
                  <div className="rounded-2xl bg-white p-6 shadow-lg">
                    <div className="h-2 w-16 rounded-full bg-purple-500" />
                    <div className="mt-4 h-2 w-24 rounded-full bg-gray-300" />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl bg-white p-6 shadow-lg">
                    <div className="h-2 w-20 rounded-full bg-green-500" />
                    <div className="mt-4 h-2 w-16 rounded-full bg-gray-300" />
                    <div className="mt-2 h-2 w-12 rounded-full bg-gray-200" />
                  </div>
                  <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 p-6 shadow-lg">
                    <div className="h-2 w-12 rounded-full bg-white" />
                    <div className="mt-4 h-2 w-20 rounded-full bg-white/70" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;