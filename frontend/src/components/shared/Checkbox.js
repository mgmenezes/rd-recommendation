import React from 'react';

function Checkbox({ children, type = 'checkbox', className = '', ...props }) {
  const baseInputClasses =
    'h-4 w-4 rounded border-slate-300 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0';

  return (
    <label className="flex items-center gap-2 cursor-pointer select-none py-1">
      <input
        type={type}
        className={`${baseInputClasses} shrink-0 ${className}`}
        {...props}
      />
      <span className="text-sm sm:text-[0.95rem] leading-snug  text-slate-700">
        {children}
      </span>
    </label>
  );
}

export default Checkbox;
