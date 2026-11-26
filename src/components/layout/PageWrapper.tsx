import { ReactNode, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

interface PageWrapperProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function PageWrapper({ title, description, children }: PageWrapperProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = `${title} — HALIMIK`;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description, lang]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-editorial px-6 py-14 md:px-10 md:py-20"
    >
      {children}
    </motion.div>
  );
}
