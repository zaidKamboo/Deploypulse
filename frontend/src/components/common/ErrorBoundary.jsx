import { Component } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Link } from "react-router-dom";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
            errorId: null,
        };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        const errorId = crypto.randomUUID();

        this.setState({ errorId });

        if (import.meta.env.DEV) {
            console.error("DeployPulse Application Error:", {
                error,
                errorInfo,
                errorId,
            });
        }


    }

    handleRetry = () => {
        this.setState({
            hasError: false,
            errorId: null,
        });
    };

    render() {
        if (this.state.hasError) {
            return (
                <main className="flex min-h-screen items-center justify-center bg-[#09090b] px-4">
                    <div className="w-full max-w-md text-center">

                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">
                            <AlertTriangle className="h-8 w-8 text-red-400" />
                        </div>

                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                            DeployPulse / System Error
                        </p>

                        <h1 className="text-2xl font-semibold tracking-tight text-white">
                            Something went wrong
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-zinc-400">
                            An unexpected error occurred while rendering this page.
                            Your existing account data has not been intentionally modified.
                        </p>

                        {this.state.errorId && (
                            <p className="mt-4 text-xs text-zinc-600">
                                Error reference: {this.state.errorId}
                            </p>
                        )}

                        <div className="mt-7 flex flex-wrap justify-center gap-3">

                            <button
                                type="button"
                                onClick={this.handleRetry}
                                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                            >
                                <RefreshCw size={16} />
                                Try again
                            </button>

                            <Link
                                to="/dashboard"
                                onClick={this.handleRetry}
                                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
                            >
                                <Home size={16} />
                                Dashboard
                            </Link>

                        </div>

                    </div>
                </main>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;