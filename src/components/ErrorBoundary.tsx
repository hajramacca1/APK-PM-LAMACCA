import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kesalahan saat memuat tampilan.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('GP - LAMACCA runtime error:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-50 via-white to-blue-50 p-6">
          <div className="max-w-md w-full bg-white border border-sky-200 rounded-2xl p-6 shadow-sm text-center space-y-4">
            <h1 className="text-lg font-bold text-slate-900">
              GP - LAMACCA
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Aplikasi mengalami kendala saat memuat halaman. Muat ulang halaman
              untuk mencoba kembali.
            </p>
            {this.state.errorMessage ? (
              <p className="text-xs text-slate-500 bg-sky-50 border border-sky-100 rounded-lg px-3 py-2 break-words">
                {this.state.errorMessage}
              </p>
            ) : null}
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
