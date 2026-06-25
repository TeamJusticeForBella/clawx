/**
 * Streaming Area Component
 * Isolates high-frequency AI streaming state to prevent re-rendering the main Chat component.
 */
import { useState, useEffect, memo } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { useChatStore, type RawMessage } from '@/stores/chat';
import { ChatMessage } from './ChatMessage';
import { extractText, extractThinking, extractImages, extractToolUse } from './message-utils';

export function StreamingArea() {
  const sending = useChatStore((s) => s.sending);
  const streamingMessage = useChatStore((s) => s.streamingMessage);
  const streamingTools = useChatStore((s) => s.streamingTools);
  const pendingFinal = useChatStore((s) => s.pendingFinal);
  const showThinking = useChatStore((s) => s.showThinking);

  const [streamingTimestamp, setStreamingTimestamp] = useState<number>(0);

  // Update timestamp when sending starts
  useEffect(() => {
    if (sending && streamingTimestamp === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStreamingTimestamp(Date.now() / 1000);
    } else if (!sending && streamingTimestamp !== 0) {
      setStreamingTimestamp(0);
    }
  }, [sending, streamingTimestamp]);

  if (!sending) return null;

  const streamMsg = streamingMessage && typeof streamingMessage === 'object'
    ? streamingMessage as unknown as { role?: string; content?: unknown; timestamp?: number }
    : null;
  const streamText = streamMsg ? extractText(streamMsg) : (typeof streamingMessage === 'string' ? streamingMessage : '');
  const hasStreamText = streamText.trim().length > 0;
  const streamThinking = streamMsg ? extractThinking(streamMsg) : null;
  const hasStreamThinking = showThinking && !!streamThinking && streamThinking.trim().length > 0;
  const streamTools = streamMsg ? extractToolUse(streamMsg) : [];
  const hasStreamTools = streamTools.length > 0;
  const streamImages = streamMsg ? extractImages(streamMsg) : [];
  const hasStreamImages = streamImages.length > 0;
  const hasStreamToolStatus = streamingTools.length > 0;

  const shouldRenderStreaming = hasStreamText || hasStreamThinking || hasStreamTools || hasStreamImages || hasStreamToolStatus;
  const hasAnyStreamContent = hasStreamText || hasStreamThinking || hasStreamTools || hasStreamImages || hasStreamToolStatus;

  return (
    <>
      {/* Streaming message */}
      {shouldRenderStreaming && (
        <ChatMessage
          message={(streamMsg
            ? {
                ...(streamMsg as Record<string, unknown>),
                role: (typeof streamMsg.role === 'string' ? streamMsg.role : 'assistant') as RawMessage['role'],
                content: streamMsg.content ?? streamText,
                timestamp: streamMsg.timestamp ?? streamingTimestamp,
              }
            : {
                role: 'assistant',
                content: streamText,
                timestamp: streamingTimestamp,
              }) as RawMessage}
          showThinking={showThinking}
          isStreaming
          streamingTools={streamingTools}
        />
      )}

      {/* Activity indicator: waiting for next AI turn after tool execution */}
      {pendingFinal && !shouldRenderStreaming && (
        <ActivityIndicator />
      )}

      {/* Typing indicator when sending but no stream content yet */}
      {!pendingFinal && !hasAnyStreamContent && (
        <TypingIndicator />
      )}
    </>
  );
}

// ── Typing Indicator ────────────────────────────────────────────

/**
 * Optimization: Memoized to prevent re-renders during high-frequency
 * streaming updates when no content is yet available.
 */
const TypingIndicator = memo(function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full mt-1 bg-black/5 dark:bg-white/5 text-foreground">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="bg-black/5 dark:bg-white/5 text-foreground rounded-2xl px-4 py-3">
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
});

// ── Activity Indicator (shown between tool cycles) ─────────────

/**
 * Optimization: Memoized to prevent re-renders during tool processing.
 */
const ActivityIndicator = memo(function ActivityIndicator() {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full mt-1 bg-black/5 dark:bg-white/5 text-foreground">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="bg-black/5 dark:bg-white/5 text-foreground rounded-2xl px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
          <span>Processing tool results…</span>
        </div>
      </div>
    </div>
  );
});
