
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
      className="flex h-full min-h-[270px] flex-col rounded-2xl bg-card p-6 shadow-md transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl sm:p-7"
      style={{
        boxShadow: '0 4px 6px -1px rgba(196, 30, 58, 0.05), 0 2px 4px -1px rgba(196, 30, 58, 0.03)'
      }}
    >
      <div className="flex h-full flex-col gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-primary">
          <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
        </div>
        <h3 className="min-h-[3.5rem] text-xl font-semibold leading-snug text-foreground">
          {title}
        </h3>
        <p className="min-h-[4.5rem] flex-1 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-semibold text-primary transition-all group-hover:gap-3">
          Learn more <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </motion.div>
    </Link>
  );
}

export default ServiceCard;
