// Error severity levels
export const ErrorSeverity = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

// Error categories
export const ErrorCategory = {
  UI: 'ui',
  API: 'api',
  ROUTING: 'routing',
  STATE: 'state',
  RENDER: 'render'
};

/**
 * Formats error details for consistent reporting
 */
const formatErrorDetails = (error, errorInfo, category = ErrorCategory.UI) => {
  return {
    message: error.message,
    name: error.name,
    stack: error.stack,
    componentStack: errorInfo?.componentStack,
    category,
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    url: window.location.href,
    userAgent: navigator.userAgent
  };
};

/**
 * Determines error severity based on error type and context
 */
const determineErrorSeverity = (error) => {
  if (error instanceof TypeError || error instanceof ReferenceError) {
    return ErrorSeverity.HIGH;
  }
  if (error instanceof SyntaxError) {
    return ErrorSeverity.CRITICAL;
  }
  return ErrorSeverity.MEDIUM;
};

/**
 * Main error reporting function
 */
export const reportError = async (error, errorInfo, category = ErrorCategory.UI) => {
  const errorDetails = formatErrorDetails(error, errorInfo, category);
  const severity = determineErrorSeverity(error);

  // Always log in development
  if (process.env.NODE_ENV === 'development') {
    console.group('🚨 Error Report');
    console.error('Error:', error);
    console.error('Details:', errorDetails);
    console.error('Severity:', severity);
    console.groupEnd();
    return;
  }

  // In production, send to error reporting service
  try {
    // TODO: Replace with your error reporting service
    // Example: Sentry, LogRocket, etc.
    // await errorReportingService.capture({
    //   ...errorDetails,
    //   severity
    // });

    // For now, just log to console in production
    console.error('[Error Report]', {
      ...errorDetails,
      severity
    });
  } catch (reportingError) {
    // Fallback logging if error reporting fails
    console.error('Error reporting failed:', reportingError);
    console.error('Original error:', error);
  }
};

/**
 * Wrapper for handling async errors
 */
export const withErrorBoundary = (fn) => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      reportError(error, null, ErrorCategory.API);
      throw error; // Re-throw to be caught by React error boundary
    }
  };
};

/**
 * Track page errors
 */
export const trackPageError = (error, page) => {
  reportError(error, { page }, ErrorCategory.ROUTING);
};

/**
 * Initialize global error handlers
 */
export const initializeErrorTracking = () => {
  window.onerror = (message, source, lineno, colno, error) => {
    reportError(error || new Error(message), {
      source,
      lineno,
      colno
    });
  };

  window.onunhandledrejection = (event) => {
    reportError(event.reason, null, ErrorCategory.API);
  };
};