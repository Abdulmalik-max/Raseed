import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Component, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Branded error boundary catching unhandled runtime errors in routes or components.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'حدث خطأ غير متوقع أثناء عرض الصفحة.',
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-xxl py-5">
          <div className="empty-state my-4">
            <div className="mb-2 text-danger d-inline-flex">
              <AlertTriangle size={28} aria-hidden="true" />
            </div>
            <h2 className="fw-bold mb-2" style={{ fontSize: '1.15rem' }}>
              حدث خلل تقني مؤقت
            </h2>
            <p className="text-secondary mb-3" style={{ fontSize: '0.86rem' }}>
              {this.state.errorMessage}
            </p>
            <button type="button" className="btn btn-brand btn-sm" onClick={this.handleReset}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>إعادة المحاولة</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
