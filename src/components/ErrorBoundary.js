import React from 'react';
import { reportError, ErrorCategory } from '../utils/errorReporting';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { 
      hasError: true,
      error: error
    };
  }

  async componentDidCatch(error, errorInfo) {
    try {
      // Report error to our error tracking system
      await reportError(error, errorInfo, ErrorCategory.RENDER);

      // Update state with error details
      this.setState({
        errorInfo: errorInfo,
        errorId: new Date().getTime().toString(36) // Generate unique error ID for reference
      });
    } catch (reportingError) {
      // Fallback if error reporting fails
      console.error('Error reporting failed:', reportingError);
      console.error('Original error:', error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
          <div className="text-center max-w-xl mx-auto px-4">
            <h2 className="text-2xl font-bold mb-4">Oops, something went wrong!</h2>
            <p className="text-gray-300 mb-6">
              {process.env.NODE_ENV === 'development' ? (
                <>
                  <div className="text-left p-4 bg-gray-800 rounded-lg mb-4 overflow-auto max-h-48">
                    <p className="text-red-400 mb-2">{this.state.error && this.state.error.toString()}</p>
                    <pre className="text-xs text-gray-400">
                      {this.state.errorInfo && this.state.errorInfo.componentStack}
                    </pre>
                  </div>
                </>
              ) : (
                <>
                  <p>We're working on fixing this issue.</p>
                  {this.state.errorId && (
                    <p className="text-sm text-gray-400 mt-2">
                      Error ID: {this.state.errorId}
                    </p>
                  )}
                </>
              )}
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Refresh Page
              </button>
              <button
                onClick={() => window.history.back()}
                className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;