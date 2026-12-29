'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label="Toggle language"
      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:bg-secondary"
    >
      <span className={language === 'en' ? 'text-foreground font-semibold' : 'text-muted-foreground'}>
        EN
      </span>
      <span className="text-muted-foreground/50">/</span>
      <span className={language === 'br' ? 'text-foreground font-semibold' : 'text-muted-foreground'}>
        PT
      </span>
    </button>
  );
};
