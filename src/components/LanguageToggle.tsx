import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
export function LanguageToggle() {
  const { i18n } = useTranslation();
  const languages = [
    { code: 'en', label: 'English', dir: 'ltr' },
    { code: 'ar', label: 'العربية', dir: 'rtl' },
    { code: 'tr', label: 'Türkçe', dir: 'ltr' },
  ];
  const currentLanguage = languages.find(l => l.code === i18n.language) || languages[0];
  const handleLanguageChange = (code: string, dir: string) => {
    i18n.changeLanguage(code);
    document.documentElement.dir = dir;
    document.documentElement.lang = code;
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="rounded-xl border-slate-200 bg-white shadow-soft h-10 px-3 flex gap-2">
          <Globe className="h-4 w-4 text-royal" />
          <span className="text-xs font-bold uppercase">{currentLanguage.code}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="rounded-2xl p-2 min-w-[120px]">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            className="rounded-xl cursor-pointer font-medium"
            onClick={() => handleLanguageChange(lang.code, lang.dir)}
          >
            {lang.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}