
import React from 'react';
import { motion } from 'framer-motion';

function StatCard({ icon: Icon, number, label, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        <div>
          <div className="text-4xl font-bold text-primary" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {number}
          </div>
          <div className="text-sm font-medium text-muted-foreground mt-2">
            {label}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default StatCard;
