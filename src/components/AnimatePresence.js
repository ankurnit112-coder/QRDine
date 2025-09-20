import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export default function AnimatedRoutes({ children }) {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  
  return (
    <AnimatePresence mode="wait" initial={false}>
      <div key={location.pathname}>
        {children}
      </div>
    </AnimatePresence>
  );
}