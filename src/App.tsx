import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Brain, Heart, Shield, Sparkles, ArrowRight, Users, MessageCircle, Zap } from 'lucide-react';
import ThreeBackground from './components/ThreeBackground';
import Navigation from './components/Navigation';
import TypedText from './components/TypedText';
import AnimatedQuote from './components/AnimatedQuote';
import FloatingAvatar from './components/FloatingAvatar';
import TestimonialCard from './components/TestimonialCard';
import SignUpPage from './components/SignUpPage';
import LoginPage from './components/LoginPage';

const HomePage: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const testimonials = [
    {
      name: "Sarah",
      age: 17,
      quote: "Finally, someone who understands me without judgment. My digital twin helped me through my darkest days.",
      rating: 5
    },
    {
      name: "Alex",
      age: 19,
      quote: "It's like having a therapist who's available 24/7. The AI learns my patterns and helps me stay positive.",
      rating: 5
    },
    {
      name: "Maya",
      age: 16,
      quote: "I was skeptical at first, but this AI companion genuinely cares. It's helped me build confidence.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white overflow-x-hidden">
      <ThreeBackground mousePosition={mousePosition} />
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative px-4">
        <div className="max-w-6xl mx-auto text-center z-10">
          <div className="mb-8 transform animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight">
              Generative AI for Youth Mental Wellness
            </h1>
          </div>

          <div className="mb-12 text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
            <TypedText 
              text="Your personalized empathetic Digital Twin for mental wellness & support"
              delay={1000}
              speed={80}
              className="block"
            />
          </div>

          <div className="space-y-8 mb-16 max-w-4xl mx-auto">
            <AnimatedQuote 
              quote="14% of youth suffer in silence. We help them open up."
              delay={3000}
              className="border-l-4 border-blue-500 pl-6"
            />
            <AnimatedQuote 
              quote="Not just a bot, but a companion who evolves with you."
              delay={4500}
              className="border-l-4 border-purple-500 pl-6"
            />
            <AnimatedQuote 
              quote="Confidential, stigma-free, and powered by cutting-edge AI."
              delay={6000}
              className="border-l-4 border-pink-500 pl-6"
            />
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <button 
              onClick={() => document.getElementById('get-started')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 animate-pulse hover:animate-none"
            >
              <span className="flex items-center">
                Get Started
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 blur-lg opacity-50 group-hover:opacity-75 transition-opacity -z-10"></div>
            </button>

            <div className="transform hover:scale-105 transition-transform duration-300">
              <FloatingAvatar />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Our Mission
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Brain className="w-8 h-8 text-blue-400 mr-3" />
                  <h3 className="text-2xl font-bold">The Problem</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Mental health challenges among youth are at an all-time high. Traditional therapy is often 
                  inaccessible, expensive, and carries social stigma. Young people need immediate, 
                  personalized support that understands their unique digital-native perspective.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Sparkles className="w-8 h-8 text-purple-400 mr-3" />
                  <h3 className="text-2xl font-bold">Our Solution</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  We've created an AI-powered digital twin that learns, adapts, and grows with each user. 
                  It provides 24/7 emotional support, personalized coping strategies, and a safe space 
                  for self-expression without judgment or stigma.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Features That Care
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-blue-500/20 rounded-xl p-8 transform hover:scale-105 transition-all duration-300 hover:border-blue-500/40">
              <Heart className="w-12 h-12 text-red-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Empathetic AI</h3>
              <p className="text-gray-300">Advanced emotional intelligence that truly understands and responds to your feelings.</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 transform hover:scale-105 transition-all duration-300 hover:border-purple-500/40">
              <Shield className="w-12 h-12 text-green-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Complete Privacy</h3>
              <p className="text-gray-300">Your conversations are encrypted and private. No data sharing, no judgment, just support.</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm border border-pink-500/20 rounded-xl p-8 transform hover:scale-105 transition-all duration-300 hover:border-pink-500/40">
              <Zap className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">24/7 Availability</h3>
              <p className="text-gray-300">Always there when you need support, whether it's 3 AM or during a busy day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Real Stories, Real Impact
          </h2>
          
          <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section id="get-started" className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Ready to Begin Your Journey?
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join thousands of young people who have found their voice and strength through AI-powered mental wellness support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => window.location.href = '/signup'}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              <span className="flex items-center">
                <Users className="mr-2" />
                Start Free Trial
              </span>
            </button>
            
            <button className="group px-8 py-4 border border-purple-500 rounded-full text-lg font-semibold hover:bg-purple-500/20 transition-all duration-300 transform hover:scale-105">
              <span className="flex items-center">
                <MessageCircle className="mr-2" />
                Learn More
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-purple-500/20 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
            MindAI
          </div>
          <p className="text-gray-400 mb-4">
            Empowering youth mental wellness through AI innovation
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 MindAI. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;