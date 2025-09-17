import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  age: number;
  quote: string;
  rating: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, age, quote, rating }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 min-w-[300px] transform hover:scale-105 transition-all duration-300 hover:border-purple-500/40">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
          {name.charAt(0)}
        </div>
        <div className="ml-3">
          <h4 className="text-white font-semibold">{name}</h4>
          <p className="text-gray-400 text-sm">Age {age}</p>
        </div>
      </div>
      
      <div className="flex mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}
          />
        ))}
      </div>
      
      <p className="text-gray-300 italic">"{quote}"</p>
    </div>
  );
};

export default TestimonialCard;