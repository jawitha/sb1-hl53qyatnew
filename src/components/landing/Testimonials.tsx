import React from 'react';
import { Star } from 'lucide-react';
import Card from '../common/Card';

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
}

const Testimonial: React.FC<TestimonialProps> = ({ quote, author, role }) => (
  <Card className="p-6">
    <div className="flex items-center mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
      ))}
    </div>
    
    <blockquote className="text-gray-700 mb-4">
      "{quote}"
    </blockquote>
    
    <div className="flex items-center">
      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
        <span className="text-white font-bold text-sm">
          {author.split(' ').map(n => n[0]).join('')}
        </span>
      </div>
      <div>
        <p className="font-medium">{author}</p>
        <p className="text-sm text-gray-600">{role}</p>
      </div>
    </div>
  </Card>
);

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "SnippetNest has completely transformed how I manage content for my clients. The AI generator saves me hours every week.",
      author: "Sarah Johnson",
      role: "Social Media Manager"
    },
    {
      quote: "As a solo entrepreneur, SnippetNest helps me maintain a consistent social presence without the stress of constant creation.",
      author: "Mark Chen",
      role: "Founder, TechStartup"
    },
    {
      quote: "The scheduling feature alone is worth the price. Add in the AI generation and it's an absolute no-brainer for any creator.",
      author: "Priya Patel",
      role: "Content Creator"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Loved by creators everywhere
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of content creators who've revolutionized their social media workflow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Testimonial key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;