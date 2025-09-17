import React, { useState, useEffect } from 'react';

interface AnimatedQuoteProps {
  quote: string;
  delay: number;
  className?: string;
}

const AnimatedQuote: React.FC<AnimatedQuoteProps> = ({ quote, delay, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transform transition-all duration-1000 ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-8 scale-95'
      } ${className}`}
    >
      <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
        "{quote}"
      </p>
    </div>
  );
};

export default AnimatedQuote;