
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Tag } from 'lucide-react';

function OfferCard({ title, price, description, delay = 0, onBookClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-primary/20 hover:border-primary/40 group"
    >
      <div className="flex flex-col h-full space-y-6">
        <div className="flex items-start justify-between">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
            <Tag className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
          </div>
          <div className="px-3 py-1 bg-secondary/20 text-secondary font-semibold text-sm rounded-full">
            Limited Offer
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-foreground mb-3">
            {title}
          </h3>
          <div className="text-3xl font-extrabold text-primary mb-3" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {price}
          </div>
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
        <Button
          onClick={onBookClick}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 active:scale-[0.98]"
        >
          Grab offer now
        </Button>
      </div>
    </motion.div>
  );
}

export default OfferCard;
