
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

function DoctorCard({ image, name, specialty, delay = 0, onBookClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden w-full max-w-[280px] justify-self-center group"
    >
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-40 sm:h-44 object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4 space-y-2">
        <div>
          <h3 className="text-base font-semibold leading-snug text-foreground min-h-[2.5rem]">
            {name}
          </h3>
          {specialty && (
            <p className="text-sm text-primary font-medium mt-1">
              {specialty}
            </p>
          )}
        </div>
        <Button
          onClick={onBookClick}
          className="w-full h-9 text-sm bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 active:scale-[0.98]"
        >
          Book appointment
        </Button>
      </div>
    </motion.div>
  );
}

export default DoctorCard;
