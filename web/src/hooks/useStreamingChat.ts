import { useCallback, useState } from "react";

type UseStreamingChatResult = {
  sendPrompt: (prompt: string) => Promise<void>;
  isLoading: boolean;
  response: string;
  error: string | null;
  reset: () => void;
};

export function useStreamingChat(): UseStreamingChatResult {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setResponse("");
    setError(null);
  }, []);

  const sendPrompt = useCallback(async (prompt: string) => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setResponse("");
    setError(null);

    try {
      const res = await fetch("/api/test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        let message = "Something went wrong. Please try again.";

        try {
          const data = await res.json();
          if (data?.error && typeof data.error === "string") {
            message = data.error;
          }
        } catch {
          // ignore JSON parse errors and fall back to default message
        }

        throw new Error(message);
      }

      if (!res.body) {
        throw new Error("No response body received from the server.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      // Stream the response as it arrives
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        if (chunk) {
          setResponse((prev) => prev + chunk);
        }
      }
    } catch (err) {
      console.error("Streaming error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unexpected error occurred. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    sendPrompt,
    isLoading,
    response,
    error,
    reset,
  };
}

