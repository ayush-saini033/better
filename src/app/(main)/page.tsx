"use client"
import React, { useState } from 'react';
import  Link  from 'next/link';
import { ArrowRight, Shield, Clock, DollarSign, Star } from 'lucide-react';
import AIMortgageHero from '../_components/heading';
import TestimonialSection from '../_components/testimonial';
import MortgageGrid from '../_components/mortgageGrid';

const Home = () => {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [downPayment, setDownPayment] = useState(100000);

  const monthlyPayment = Math.round((loanAmount - downPayment) * 0.004);

  return (
    <div className="min-h-screen">
      <AIMortgageHero />
      <TestimonialSection />
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-800to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  The way home
                  <br />
                  <span className="text-emerald-800">lending</span>
                  <br />
                  should be
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Fast, fair, and completely online. Get approved for your
                  mortgage in minutes, not weeks.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/start"
                  className="bg-emerald-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-emerald-800 transition-all transform hover:scale-105 inline-flex items-center justify-center group"
                >
                  Start my approval
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="border-2 border-emerald-800 text-emerald-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-emerald-800transition-all">
                  Get rates
                </button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-emerald-800 mr-2" />
                  <span>Bank-level security</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-emerald-800 mr-2" />
                  <span>3-minute application</span>
                </div>
              </div>
            </div>

            {/* Calculator Card */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Calculate your payment
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Home price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-500">
                      $
                    </span>
                    <input
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-800 focus:border-transparent text-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Down payment
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-500">
                      $
                    </span>
                    <input
                      type="number"
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-800 focus:border-transparent text-lg"
                    />
                  </div>
                </div>

                <div className="bg-emerald-800p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">
                    Monthly payment
                  </div>
                  <div className="text-3xl font-bold text-emerald-800">
                    ${monthlyPayment.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    Principal & Interest • Rate: 6.75% APR
                  </div>
                </div>

                <Link
                  href="/start"
                  className="w-full bg-emerald-800 text-white py-3 px-4 rounded-lg font-semibold hover:bg-emerald-800 transition-colors text-center block"
                >
                  Get pre-approved
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">$100B+</div>
              <div className="text-gray-600">In funded loans</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">400K+</div>
              <div className="text-gray-600">Customers served</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">4.6</div>
              <div className="text-gray-600 flex items-center justify-center">
                <Star className="h-5 w-5 text-yellow-400 mr-1" />
                Trustpilot rating
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">8 min</div>
              <div className="text-gray-600">Avg. approval time</div>
            </div>
          </div>
        </div>
      </section>
      <MortgageGrid />

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why choose Better?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;ve reimagined the mortgage process to make it faster, more
              transparent, and completely digital.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="bg-emerald-600/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Clock className="h-8 w-8 text-emerald-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Lightning fast
              </h3>
              <p className="text-gray-600">
                Get approved for your mortgage in as little as 3 minutes. Our
                digital-first process eliminates unnecessary delays.
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Lower costs</h3>
              <p className="text-gray-600">
                No hidden fees, no origination fees, and competitive rates. We
                pass our savings directly to you.
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Completely secure
              </h3>
              <p className="text-gray-600">
                Bank-level security with 256-bit encryption. Your personal
                information is always protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What our customers say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                &quot;Better made buying my first home so easy. The entire
                process was completed online and I got approved in
                minutes!&quot;
              </p>
              <div className="text-sm text-gray-600">- Sarah M., Homeowner</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                &quot;I saved thousands compared to traditional lenders. The
                rates were competitive and there were no hidden fees.&quot;
              </p>
              <div className="text-sm text-gray-600">- James T., Homeowner</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                &quot;The customer service was incredible. They walked me
                through every step and answered all my questions promptly.&quot;
              </p>
              <div className="text-sm text-gray-600">- Maria L., Homeowner</div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 bg-emerald-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to start your journey home?
          </h2>
          <p className="text-xl text-emerald-800 mb-8 max-w-2xl mx-auto">
            Join hundreds of thousands of satisfied customers who chose Better
            for their home financing needs.
          </p>
          <Link
            href="/start"
            className="bg-white text-emerald-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all transform hover:scale-105 inline-flex items-center group"
          >
            Get started today
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;