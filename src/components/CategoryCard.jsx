import React from 'react';
import { 
  ShoppingBag, 
  Carrot, 
  Pill, 
  Sprout, 
  BookOpen, 
  Utensils 
} from 'lucide-react';

const iconMap = {
  ShoppingBag: ShoppingBag,
  Carrot: Carrot,
  Pill: Pill,
  Sprout: Sprout,
  BookOpen: BookOpen,
  Utensils: Utensils,
};

export default function CategoryCard({ category, onSelect }) {
  const IconComponent = iconMap[category.iconName] || ShoppingBag;

  return (
    <div
      onClick={() => onSelect && onSelect(category)}
      className="group cursor-pointer bg-white rounded-2xl p-4 sm:p-5 border border-emerald-100/70 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-200 transform hover:-translate-y-1 flex flex-col justify-between"
    >
      <div className="flex items-start justify-between">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center border shadow-xs group-hover:scale-105 transition-transform`}>
          <IconComponent className="w-6 h-6" />
        </div>
        <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
          તાજું સ્ટોક
        </span>
      </div>

      <div className="mt-4">
        <h3 className="font-bold text-slate-800 text-base sm:text-lg group-hover:text-village-green transition-colors">
          {category.name}
        </h3>
        <p className="text-xs text-slate-500 mt-1 line-clamp-1">
          {category.sub}
        </p>
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-village-orange font-semibold">
        <span>સામાન જુઓ</span>
        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </div>
  );
}
