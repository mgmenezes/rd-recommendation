import React from 'react';

function SubmitButton({ text }) {
  return (
    <button
      type="submit"
      className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-slate-900 transition-colors"
    >
      {text}
    </button>
  );
}

export default SubmitButton;
