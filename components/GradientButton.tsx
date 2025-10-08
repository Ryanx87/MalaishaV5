
import React, { ReactNode } from 'react';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  icon?: ReactNode;
}

const GradientButton: React.FC<GradientButtonProps> = ({ children, icon, ...props }) => {
  return (
    <button
      {...props}
      className={`w-full flex items-center justify-center bg-gradient-to-r from-purple-600 to-black text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75 transition-all duration-300 ease-in-out ${props.className}`}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

export default GradientButton;
