import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, TrendingUp, Users, Award, Zap, CheckCircle } from 'lucide-react';
import Footer from '../components/Layout/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 backdrop-blur-sm bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold gradient-text">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">B</span>
            </div>
            BugBounty
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-primary-600 transition">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-600 hover:text-primary-600 transition">
              How it Works
            </a>
            <a href="#benefits" className="text-gray-600 hover:text-primary-600 transition">
              Benefits
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/auth?mode=login" className="text-gray-600 hover:text-primary-600 transition font-medium">
              Login
            </Link>
            <Link to="/auth?mode=signup" className="btn-primary btn-sm">
              Sign Up
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6 inline-block">
            <div className="px-4 py-2 bg-primary-50 border border-primary-200 rounded-full">
              <span className="text-primary-600 font-semibold text-sm">🚀 Welcome to the Future of Security</span>
            </div>
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Find Security Vulnerabilities
            <br />
            <span className="gradient-text">Earn Bounties</span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Join our community of security researchers and earn rewards for finding and reporting security vulnerabilities. Protect the internet and get paid for it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/auth?mode=signup" className="btn-primary btn-lg">
              Get Started
              <ArrowRight size={20} />
            </Link>
            <button className="btn-outline btn-lg">
              Learn More
            </button>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-300 to-blue-300 rounded-2xl blur-3xl opacity-20 -z-10"></div>
            <div className="bg-gradient-to-br from-primary-100 to-blue-50 rounded-2xl p-8 border border-primary-200">
              <div className="grid grid-cols-3 gap-4 mb-4">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="h-20 bg-white rounded-lg animate-pulse"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">$2.5M+</div>
              <p className="text-gray-600">Total Bounties Paid</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">5000+</div>
              <p className="text-gray-600">Security Researchers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">10,000+</div>
              <p className="text-gray-600">Vulnerabilities Found</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Powerful Features</h2>
            <p className="section-subtitle">Everything you need to find vulnerabilities and earn rewards</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Secure Platform',
                description: 'Industry-leading security protocols to protect your data and submissions.'
              },
              {
                icon: TrendingUp,
                title: 'Earn More',
                description: 'Competitive bounties for different severity levels of vulnerabilities.'
              },
              {
                icon: Users,
                title: 'Community',
                description: 'Join thousands of security researchers and collaborate globally.'
              },
              {
                icon: Award,
                title: 'Recognition',
                description: 'Get recognized for your contributions to the security community.'
              },
              {
                icon: Zap,
                title: 'Fast Payouts',
                description: 'Quick and reliable payments through multiple payment methods.'
              },
              {
                icon: CheckCircle,
                title: 'Transparent Process',
                description: 'Clear guidelines and transparent evaluation of submissions.'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} className="text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">How It Works</h2>
            <p className="section-subtitle">Simple steps to start earning</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '1', title: 'Sign Up', description: 'Create your account and set up your profile' },
              { number: '2', title: 'Find Bugs', description: 'Search for vulnerabilities in our programs' },
              { number: '3', title: 'Submit Report', description: 'Submit detailed vulnerability reports' },
              { number: '4', title: 'Get Paid', description: 'Receive bounties for approved vulnerabilities' }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="card text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-400 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 -right-4 text-primary-400 text-2xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 lg:px-8 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Earning?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Join our community of security researchers and start finding vulnerabilities today.
          </p>
          <Link to="/auth?mode=signup" className="btn-primary btn-lg bg-white text-primary-600 hover:bg-gray-100">
            Create Account
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
