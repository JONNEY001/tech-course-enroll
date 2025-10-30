
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Book, Users, Target, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About KARTELO TECHNOLOGY SKILLS
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Empowering the next generation of technology professionals through quality education
          </p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-4">
                At KARTELO TECHNOLOGY SKILLS, we are dedicated to providing comprehensive and 
                accessible technology education that prepares students for successful careers in 
                the digital age.
              </p>
              <p className="text-gray-600">
                We focus on practical, hands-on learning experiences in Computer Science, 
                Information Technology, and Database Management to ensure our students are 
                job-ready upon completion.
              </p>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-gray-600 mb-4">
                To become the leading platform for technology skills development, bridging 
                the gap between academic knowledge and industry requirements.
              </p>
              <p className="text-gray-600">
                We envision a future where quality technology education is accessible to 
                everyone, regardless of their background or location.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="bg-blue-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Book className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Courses</h3>
              <p className="text-gray-600">
                Carefully crafted curriculum designed by industry experts
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="bg-teal-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Instructors</h3>
              <p className="text-gray-600">
                Learn from experienced professionals with real-world expertise
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="bg-green-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Career Support</h3>
              <p className="text-gray-600">
                Ongoing support to help you achieve your career goals
              </p>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <Target className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-600">Industry-relevant curriculum updated regularly</span>
                </li>
                <li className="flex items-start">
                  <Target className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-600">Hands-on projects and real-world applications</span>
                </li>
                <li className="flex items-start">
                  <Target className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-600">Flexible learning schedules</span>
                </li>
              </ul>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <Target className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-600">Comprehensive student support</span>
                </li>
                <li className="flex items-start">
                  <Target className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-600">Affordable pricing with payment plans</span>
                </li>
                <li className="flex items-start">
                  <Target className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-600">Certificate of completion</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;
