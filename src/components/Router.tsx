import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Route = {
  path: string;
  component: React.ComponentType;
};

type RouterProps = {
  routes: Route[];
  defaultRoute: string;
};

export function Router({ routes, defaultRoute }: RouterProps) {
  const [currentPath, setCurrentPath] = useState(() => {
    const hash = window.location.hash.slice(1) || defaultRoute;
    return hash;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || defaultRoute;
      setCurrentPath(hash);
      // Scroll to top when route changes
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [defaultRoute]);

  const CurrentComponent = routes.find(route => route.path === currentPath)?.component || 
                          routes.find(route => route.path === defaultRoute)?.component;

  if (!CurrentComponent) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentPath}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <CurrentComponent />
      </motion.div>
    </AnimatePresence>
  );
}

export function Link({ href, children, className, onClick }: { 
  href: string; 
  children: React.ReactNode; 
  className?: string;
  onClick?: () => void;
}) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = href;
    onClick?.();
  };

  return (
    <a href={`#${href}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
