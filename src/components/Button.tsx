'use client';
import React from 'react';

export default function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }) {
  return (
    <button {...props} className={`${props.className ?? ''} inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 focus:outline-none`}>
      {props.children}
    </button>
  );
}
