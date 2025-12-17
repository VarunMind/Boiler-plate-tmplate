/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useRef } from "react";

export const useDebounce = (
  callback: (...args: unknown[]) => void,
  delay: number = 500
) => {
  const callbackRef = useRef(callback);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useLayoutEffect(() => {
    callbackRef.current = callback;
  });

  const naiveDebounce = useCallback(
    (
      func: (...args: unknown[]) => void,
      delayMs: number,
      ...args: unknown[]
    ) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        func(...args);
      }, delayMs);
    },
    []
  );

  return React.useMemo(
    () =>
      (...args: any) =>
        naiveDebounce(callbackRef.current, delay, ...args),
    [delay, naiveDebounce]
  );
};
