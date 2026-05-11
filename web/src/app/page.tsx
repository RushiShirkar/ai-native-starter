"use client";

import { useState, FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useStreamingChat } from "@/hooks/useStreamingChat";

export default function HomePage() {
  const [prompt, setPrompt] = useState("");

  const { sendPrompt, isLoading, response, error, reset } = useStreamingChat();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await sendPrompt(prompt);
  };

  const handleReset = () => {
    setPrompt("");
    reset();
  };

  const showPlaceholder = !response && !error && !isLoading;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-3xl">
          <Card className="shadow-sm border-border/80 bg-card/80 backdrop-blur">
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg font-semibold">
                AI Playground
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Ask anything and watch the response stream in, similar to a
                modern AI chat experience.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-3">
                <Textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  placeholder="Ask a question, describe an idea, or paste some text you want to work with..."
                  className="min-h-[160px] resize-none"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs text-muted-foreground">
                    {isLoading
                      ? "Thinking..."
                      : "Press Enter + Shift for a new line."}
                  </div>
                  <div className="flex items-center gap-2">
                    {(response || error) && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleReset}
                        disabled={isLoading}
                      >
                        Clear
                      </Button>
                    )}
                    <Button
                      type="submit"
                      disabled={isLoading || !prompt.trim()}
                    >
                      {isLoading ? "Generating..." : "Send"}
                    </Button>
                  </div>
                </div>
              </form>

              <div className="border-t border-border/70 pt-4">
                <div className="text-xs font-medium text-muted-foreground mb-2">
                  Response
                </div>
                <div className="relative rounded-lg border border-dashed border-border/80 bg-muted/40 px-3 py-3 text-sm leading-relaxed max-h-[320px] overflow-y-auto">
                  {showPlaceholder && (
                    <p className="text-muted-foreground">
                      The AI response will appear here, streamed in real time as
                      it&apos;s generated.
                    </p>
                  )}

                  {error && (
                    <p className="text-sm text-destructive">{error}</p>
                  )}

                  {!error && response && (
                    <p className="whitespace-pre-wrap">{response}</p>
                  )}

                  {isLoading && (
                    <div className="mt-2 inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-pulse" />
                      <span>Streaming response...</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}