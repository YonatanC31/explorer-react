import { useCallback, useEffect, useState } from "react";
import type { AsyncResource, AsyncState } from "../types/async-state";

interface ResourceSnapshot<T> {
  request: (signal: AbortSignal) => Promise<T>;
  state: AsyncState<T>;
}

export function useAsyncResource<T>(
  request: (signal: AbortSignal) => Promise<T>,
): AsyncResource<T> {
  const [snapshot, setSnapshot] = useState<ResourceSnapshot<T>>({
    request,
    state: { status: "loading" },
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    void request(controller.signal).then(
      (data) => {
        if (active)
          setSnapshot({ request, state: { status: "success", data } });
      },
      (error: unknown) => {
        if (!active || controller.signal.aborted) return;
        setSnapshot({
          request,
          state: {
            status: "error",
            error:
              error instanceof Error
                ? error
                : new Error("Ocurrió un error inesperado."),
          },
        });
      },
    );
    return () => {
      active = false;
      controller.abort();
    };
  }, [request, attempt]);

  const retry = useCallback((): void => {
    setSnapshot({ request, state: { status: "loading" } });
    setAttempt((previous) => previous + 1);
  }, [request]);

  return {
    state:
      snapshot.request === request ? snapshot.state : { status: "loading" },
    retry,
  };
}
