import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "@/lib/store";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Suspense } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";

export default function App({ Component, pageProps }) {
  return (
    <SessionProvider session={pageProps.session}>
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <ErrorBoundary>
            <Suspense fallback={<LoadingScreen message="Loading Airtrail..." />}>
              <Component {...pageProps} />
            </Suspense>
          </ErrorBoundary>
        </QueryClientProvider>
      </ReduxProvider>
    </SessionProvider>
  );
}
