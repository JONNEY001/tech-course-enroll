
import React, { useState } from 'react';
import { Clock, User, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import EnrollmentModal from './EnrollmentModal';

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: string;
  price: number;
  rating: number;
  enrollments: number;
  image: string;
  category: string;
}

const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  description,
  instructor,
  duration,
  level,
  price,
  rating,
  enrollments,
  image,
  category
}) => {
  const [isEnrollmentModalOpen, setIsEnrollmentModalOpen] = useState(false);

  const handleEnrollClick = () => {
    setIsEnrollmentModalOpen(true);
  };

  return (
    <>
      <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
        <CardHeader className="p-0">
          <div className="relative h-48 overflow-hidden">
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <Badge className="absolute top-3 right-3 bg-gradient-to-r from-blue-600 to-teal-600">
              {level}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Badge variant="outline" className="text-xs">
              {category}
            </Badge>
          </div>
          
          <h3 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {description}
          </p>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>{instructor}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium">{rating}</span>
              <span className="text-sm text-gray-500">({enrollments})</span>
            </div>
            <div className="text-xl font-bold text-blue-600">
              KES {price}
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-6 pt-0">
          <Button 
            onClick={handleEnrollClick}
            className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
          >
            Enroll Now
          </Button>
        </CardFooter>
      </Card>

      <EnrollmentModal
        isOpen={isEnrollmentModalOpen}
        onClose={() => setIsEnrollmentModalOpen(false)}
        course={{ id, title, price, instructor }}
      />
    </>
  );
};

export default CourseCard;
