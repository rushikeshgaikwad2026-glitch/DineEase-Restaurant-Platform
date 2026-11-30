import React from "react";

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
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = error.message || "An unexpected error occurred.";
    try {
      const parsed = JSON.parse(readable) as { error?: string; path?: string };
      if (parsed.error) {
        readable = `${parsed.error}${parsed.path ? ` (${parsed.path})` : ""}`;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, message: readable };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-shell" style={{ maxWidth: 640, textAlign: "center", paddingTop: 90 }}>
          <p className="eyebrow">APPLICATION NOTICE</p>
          <h1 style={{ fontSize: 34, marginBottom: 12 }}>Something went wrong</h1>
          <p style={{ color: "var(--muted)", lineHeight: 1.6, marginBottom: 24 }}>
            {this.state.message}
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              this.setState({ hasError: false, message: "" });
              window.location.reload();
            }}
          >
            Reload DineEase
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
