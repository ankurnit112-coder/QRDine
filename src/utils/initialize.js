import { initializeErrorTracking } from './errorReporting';
import { trackPageError } from './errorReporting';

/**
 * Initialize all error tracking and monitoring
 */
export const initializeApp = () => {
  // Initialize global error handlers
  initializeErrorTracking();

  // Track route changes for better error context
  const originalPushState = window.history.pushState;
  window.history.pushState = function (...args) {
    try {
      originalPushState.apply(this, args);
    } catch (error) {
      trackPageError(error, args[2]); // args[2] is the URL
    }
  };
};