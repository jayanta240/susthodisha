
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

function TestimonialCard({ rating, review, patientName, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300"
    >
      <div className="flex flex-col space-y-4">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < rating
                  ? 'fill-primary text-primary'
                  : 'fill-muted text-muted'
              }`}
            />
          ))}
        </div>
        <p className="text-foreground leading-relaxed italic">
          "{review}"
        </p>
        <div className="pt-4 border-t border-border">
          <p className="font-semibold text-foreground">
            {patientName}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default TestimonialCard;
