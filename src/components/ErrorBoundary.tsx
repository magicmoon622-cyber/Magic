import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message || 'Unexpected application error' };
  }

  render() {
    if (this.state.hasError) {
      let friendly = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed?.error) {
          friendly = `${parsed.error} (${parsed.operationType || 'operation'} on ${parsed.path || 'data'})`;
        }
      } catch {
        // Non-JSON error message
      }

      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#FBF9F6] dark:bg-[#111110] text-[#171614] dark:text-[#F5F2EC]">
          <div className="max-w-md w-full bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] rounded-2xl p-6 space-y-4">
            <div className="w-11 h-11 rounded-full bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h1 className="text-lg font-semibold">Something went wrong</h1>
            <p className="text-sm text-[#5E5951] dark:text-[#A39E93] break-words">{friendly}</p>
            <button
              onClick={() => window.location.reload()}
              className="w-full h-11 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reload App
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
