
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function ServiceCard({ icon: Icon, title, description, href, delay = 0 }) {
  return (
    <Link to={href} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-2xl">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
      style={{
        boxShadow: '0 4px 6px -1px rgba(196, 30, 58, 0.05), 0 2px 4px -1px rgba(196, 30, 58, 0.03)'
      }}
    >
      <div className="flex flex-col space-y-4">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
          <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
        </div>
        <h3 className="text-xl font-semibold text-foreground">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
        <span className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
          Learn more <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </motion.div>
    </Link>
  );
}

export default ServiceCard;
