import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import CourseCard from '@/components/CourseCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Computer Science', 'Information Technology', 'Database'];

  const allCourses = [
    {
      id: '1',
      title: 'Complete Python Programming Bootcamp',
      description: 'Master Python from basics to advanced concepts including data structures, algorithms, and real-world projects.',
      instructor: 'Dr. Sarah Johnson',
      duration: '12 weeks',
      level: 'Beginner',
      price: 149,
      rating: 4.8,
      enrollments: 2341,
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      category: 'Computer Science'
    },
    {
      id: '2',
      title: 'Database Design & SQL Mastery',
      description: 'Learn database fundamentals, SQL queries, normalization, and advanced database management techniques.',
      instructor: 'Prof. Michael Chen',
      duration: '8 weeks',
      level: 'Intermediate',
      price: 129,
      rating: 4.9,
      enrollments: 1876,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80',
      category: 'Database'
    },
    {
      id: '3',
      title: 'Full Stack Web Development',
      description: 'Build modern web applications using React, Node.js, and MongoDB. Includes deployment and best practices.',
      instructor: 'Alex Rodriguez',
      duration: '16 weeks',
      level: 'Advanced',
      price: 199,
      rating: 4.7,
      enrollments: 3102,
      image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      category: 'Information Technology'
    },
    {
      id: '4',
      title: 'Java Programming Fundamentals',
      description: 'Learn Java programming from scratch with object-oriented programming concepts and practical applications.',
      instructor: 'Dr. Emily Davis',
      duration: '10 weeks',
      level: 'Beginner',
      price: 139,
      rating: 4.6,
      enrollments: 1654,
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      category: 'Computer Science'
    },
    {
      id: '5',
      title: 'Cloud Computing with AWS',
      description: 'Master Amazon Web Services including EC2, S3, RDS, and Lambda. Prepare for AWS certification.',
      instructor: 'James Wilson',
      duration: '14 weeks',
      level: 'Intermediate',
      price: 179,
      rating: 4.8,
      enrollments: 987,
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80',
      category: 'Information Technology'
    },
    {
      id: '6',
      title: 'Advanced Database Administration',
      description: 'Deep dive into database performance tuning, backup strategies, and enterprise database management.',
      instructor: 'Prof. Lisa Zhang',
      duration: '12 weeks',
      level: 'Advanced',
      price: 189,
      rating: 4.9,
      enrollments: 743,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80',
      category: 'Database'
    }
  ];

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Courses
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Explore our comprehensive catalog of technology courses designed to advance your career
          </p>
          
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap gap-4 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 
                "bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700" : 
                ""
              }
            >
              {category}
            </Button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
        
        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No courses found matching your criteria.</p>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default Courses;
