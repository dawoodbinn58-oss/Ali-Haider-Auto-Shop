import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Category } from '../types';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link
        to={category.route}
        className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/60 hover:shadow-xl"
      >
        <img
          src={category.image}
          alt={`${category.name} — Ali Haider Auto Studio Multan`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/15 transition-opacity duration-300 group-hover:via-black/65" />

        <div className="relative z-10 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
              {category.tagline}
            </p>
            <h3 className="font-display mt-1 text-xl font-bold text-white">{category.name}</h3>
            <p className="mt-1.5 line-clamp-2 text-xs text-neutral-300">{category.description}</p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-black">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
