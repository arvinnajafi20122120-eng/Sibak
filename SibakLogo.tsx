import React from 'react';
import logoImg from '../assets/images/sibak_logo_1784739141456.jpg';

interface SibakLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const SibakLogo: React.FC<SibakLogoProps> = ({
  size = 'md',
  showText = false,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-14 h-14 rounded-2xl',
    xl: 'w-24 h-24 sm:w-28 sm:h-28 rounded-3xl'
  };

  return (
    <div className={`flex items-center gap-3 shrink-0 ${className}`}>
      <div className={`relative overflow-hidden bg-white p-0.5 shadow-md shadow-emerald-500/10 border border-emerald-500/20 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center shrink-0 ${sizeClasses[size]}`}>
        <img
          src={logoImg}
          alt="لوگوی سیبک - گروه علمی و پژوهشی"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain rounded-[inherit]"
        />
      </div>
      {showText && (
        <div className="flex flex-col text-right">
          <span className="font-black bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent text-xl leading-tight">
            سیبک
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold whitespace-nowrap">
            گروه علمی و پژوهشی
          </span>
        </div>
      )}
    </div>
  );
};
