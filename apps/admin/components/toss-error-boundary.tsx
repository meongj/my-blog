'use client';

import { ErrorBoundary } from '@toss/error-boundary';
import type { ReactNode } from 'react';

type TossErrorBoundaryProps = {
  children: ReactNode;
  fallback?: (props: { error: Error; reset: () => void }) => ReactNode;
};

export function TossErrorBoundary({
  children,
  fallback,
}: TossErrorBoundaryProps) {
  return (
    <ErrorBoundary
      renderFallback={({ error, reset }) =>
        fallback ? (
          fallback({ error, reset })
        ) : (
          <div className="rounded-md border bg-card p-4 text-sm text-card-foreground">
            <p className="font-medium">일부 영역을 불러오지 못했어요.</p>
            <button
              className="mt-3 rounded-md bg-secondary px-3 py-2 text-secondary-foreground"
              type="button"
              onClick={reset}
            >
              다시 시도
            </button>
          </div>
        )
      }
    >
      {children}
    </ErrorBoundary>
  );
}
