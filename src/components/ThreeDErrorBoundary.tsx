"use client";

import { Component, ReactNode } from "react";

interface ThreeDErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ThreeDErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ThreeDErrorBoundary extends Component<
  ThreeDErrorBoundaryProps,
  ThreeDErrorBoundaryState
> {
  state: ThreeDErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ThreeDErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ThreeDErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div
          className="flex items-center justify-center min-h-[400px] bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-xl p-8"
          role="alert"
        >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[rgb(var(--destructive))]/20 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-[rgb(var(--destructive))]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-[rgb(var(--foreground))] mb-2">
              3D Scene Unavailable
            </h3>
            <p className="text-[rgb(var(--muted-foreground))] max-w-sm mx-auto">
              The interactive 3D visualization could not load. This may be due to
              WebGL compatibility or browser settings.
            </p>
            {this.state.error && (
              <details className="mt-4 text-left max-w-sm mx-auto">
                <summary className="text-xs text-[rgb(var(--muted-foreground))] cursor-pointer">
                  Error Details
                </summary>
                <pre className="mt-2 text-xs text-[rgb(var(--destructive))] overflow-auto p-2 bg-[rgb(var(--background))] rounded">
                  {this.state.error.message}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ThreeDErrorBoundary;