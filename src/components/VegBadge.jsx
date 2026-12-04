import React from 'react';

export default function VegBadge({ isVeg, className = '' }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] shrink-0 bg-white ${
        isVeg ? 'border-emerald-700' : 'border-red-700'
      } ${className}`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isVeg ? 'bg-emerald-700' : 'bg-red-700'
        }`}
      />
    </span>
  );
}
