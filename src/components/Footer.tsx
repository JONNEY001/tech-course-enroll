
import React from 'react';
import { Link } from 'react-router-dom';
import { Book, Mail, User } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-2 rounded-lg">
                <Book className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">KARTELO TECHNOLOGY SKILLS</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Empowering the next generation of tech professionals through comprehensive 
              online courses in Computer Science, IT, and Database Management.
            </p>
            <div className="flex space-x-4">
              <a href="mailto:itsjonneykartelo@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <User className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Courses</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/courses" className="hover:text-white transition-colors">Computer Science</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">Information Technology</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">Database Fundamentals</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">Web Development</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 KARTELO TECHNOLOGY SKILLS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
