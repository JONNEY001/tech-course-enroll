
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, Book, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section 
      className="relative bg-cover bg-center bg-no-repeat py-20"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80)'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
            <span className="inline-block animate-[slideInLeft_1s_ease-out]">Master</span>
            <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent inline-block animate-[slideInUp_1s_ease-out_0.3s_both]">
              {" "}Technology{" "}
            </span>
            <span className="inline-block animate-[slideInRight_1s_ease-out_0.6s_both]">Skills</span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Learn Computer Science, Information Technology, and Database Fundamentals 
            from industry experts. Build your tech career with hands-on projects and 
            real-world applications.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/courses">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 px-8">
                <Book className="h-5 w-5 mr-2" />
                Browse Courses
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline" className="px-8 bg-white/10 border-white/20 text-white hover:bg-white/20">
                <User className="h-5 w-5 mr-2" />
                Start Learning
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="bg-blue-500/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-300">50+</span>
              </div>
              <h3 className="font-semibold text-white mb-2">Expert Courses</h3>
              <p className="text-gray-300 text-sm">Comprehensive curriculum designed by industry professionals</p>
            </div>
            
            <div className="text-center">
              <div className="bg-teal-500/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-teal-300">24/7</span>
              </div>
              <h3 className="font-semibold text-white mb-2">Learn Anytime</h3>
              <p className="text-gray-300 text-sm">Access course materials and support whenever you need</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-500/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-300">95%</span>
              </div>
              <h3 className="font-semibold text-white mb-2">Success Rate</h3>
              <p className="text-gray-300 text-sm">Students successfully complete their chosen programs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
