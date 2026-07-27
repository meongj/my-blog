'use client';

import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { RotateCcw } from 'lucide-react';
import { useEffect } from 'react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { reset: resetQueryErrorBoundary } = useQueryErrorResetBoundary();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="shell">
      <div className="grid max-w-sm gap-4 text-center">
        <div className="grid gap-2">
          <h1 className="text-xl font-semibold">문제가 발생했어요</h1>
          <p className="text-sm text-muted-foreground">
            잠시 후 다시 시도해주세요.
          </p>
        </div>
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
          type="button"
          onClick={() => {
            resetQueryErrorBoundary();
            reset();
          }}
        >
          <RotateCcw aria-hidden="true" size={16} />
          다시 시도
        </button>
      </div>
    </main>
  );
}
