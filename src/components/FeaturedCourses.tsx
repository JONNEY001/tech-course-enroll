import React from 'react';
import CourseCard from './CourseCard';

const FeaturedCourses = () => {
  const featuredCourses = [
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
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start your learning journey with our most popular and highly-rated courses
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;
