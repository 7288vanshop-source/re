import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F2EC] text-[#20211F] flex items-center justify-center px-6">
          <div className="max-w-lg w-full border border-[#DCD3C5] bg-white p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B89B68] mb-3">
              REFLECTION Showroom
            </p>
            <h1 className="font-serif text-3xl mb-4">We encountered an unexpected issue</h1>
            <p className="text-sm text-[#20211F]/75 leading-relaxed mb-6">
              Please reload the page to continue exploring our collections. If you are an
              administrator, verify your Firebase permissions or connection.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] hover:bg-[#B89B68] hover:text-[#20211F] transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
