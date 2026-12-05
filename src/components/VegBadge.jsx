import React from 'react';

export default function VegBadge({ isVeg, className = '' }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-[18px] h-[18px] rounded-[3px] border-[1.5px] shrink-0 ${
        isVeg ? 'bg-emerald-950 border-emerald-300' : 'bg-red-950 border-red-300'
      } ${className}`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isVeg ? 'bg-emerald-300' : 'bg-red-300'
        }`}
      />
    </span>
  );
}
