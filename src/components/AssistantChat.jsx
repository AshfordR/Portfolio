import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styles from './AssistantChat.module.css';

const API_BASE_URL = (
  import.meta.env.VITE_ASSISTANT_API_URL || 'https://profilepilot-ai-13a3.onrender.com'
).replace(/\/+$/, '');
const REQUEST_TIMEOUT_MS = 120_000;

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi, I'm Ashford's AI assistant. Ask me about his professional experience, skills, projects, education, or awards.",
};

function groupSources(sources) {
  const grouped = new Map();

  for (const source of sources) {
    if (!source || typeof source.document !== 'string' || !source.document.trim()) continue;
    const page = Number.isInteger(source.page) && source.page > 0 ? source.page : null;
    const key = `${source.document.trim()}\u0000${page ?? ''}`;
    const group = grouped.get(key) ?? {
      document: source.document.trim(),
      page,
      excerpts: [],
    };
    if (typeof source.excerpt === 'string' && source.excerpt.trim()) {
      const excerpt = source.excerpt.trim();
      if (!group.excerpts.includes(excerpt)) group.excerpts.push(excerpt);
    }
    grouped.set(key, group);
  }

  return [...grouped.values()];
}

export default function AssistantChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [draft, setDraft] = useState('');
  const [conversationId, setConversationId] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [knowledgeStatus, setKnowledgeStatus] = useState(null);
  const [statusError, setStatusError] = useState(false);
  const [statusAttempt, setStatusAttempt] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const messageSequence = useRef(0);

  useEffect(() => {
    if (!isOpen) return undefined;

    const controller = new AbortController();
    setKnowledgeStatus(null);
    setStatusError(false);

    async function checkKnowledgeStatus() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/knowledge/status`, {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('Status request failed');

        const status = await response.json();
        if (status.status !== 'ready' && status.status !== 'not_ready') {
          throw new Error('Unexpected status response');
        }
        setKnowledgeStatus(status);
      } catch {
        if (!controller.signal.aborted) setStatusError(true);
      }
    }

    checkKnowledgeStatus();
    inputRef.current?.focus();
    return () => controller.abort();
  }, [isOpen, statusAttempt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isSending]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  function createMessageId() {
    messageSequence.current += 1;
    return `message-${messageSequence.current}`;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const question = draft.trim();
    if (!question || isSending) return;

    const userMessage = { id: createMessageId(), role: 'user', content: question };
    setMessages((current) => [...current, userMessage]);
    setDraft('');
    setIsSending(true);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          question,
          ...(conversationId ? { conversation_id: conversationId } : {}),
        }),
        signal: controller.signal,
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          response.status === 502 || response.status === 503
            ? 'The assistant is temporarily unavailable. Please try again in a moment.'
            : typeof payload?.detail === 'string'
              ? payload.detail
              : 'Your question could not be sent. Please try again.';
        throw new Error(message);
      }
      if (
        typeof payload?.answer !== 'string' ||
        typeof payload.conversation_id !== 'string'
      ) {
        throw new Error('The assistant returned an unexpected response. Please try again.');
      }

      setConversationId(payload.conversation_id);
      const assistantMessage = {
        id: createMessageId(),
        role: 'assistant',
        content: payload.answer,
        sources: Array.isArray(payload.sources) ? payload.sources : [],
      };
      setMessages((current) => [...current, assistantMessage]);
    } catch (error) {
      const message = controller.signal.aborted
        ? 'The assistant took too long to respond. It may be waking up; please try again.'
        : error instanceof TypeError
          ? 'Could not connect to the assistant. Please check your connection and try again.'
          : error.message;
      const assistantMessage = { id: createMessageId(), role: 'assistant', content: message };
      setMessages((current) => [...current, assistantMessage]);
    } finally {
      window.clearTimeout(timeout);
      setIsSending(false);
    }
  }

  function handleInputKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className={styles.root}>
      {isOpen && (
        <section
          id="assistant-chat-panel"
          className={styles.panel}
          aria-label="Ashford AI portfolio assistant"
        >
          <header className={styles.header}>
            <div>
              <p className={styles.eyebrow}>PORTFOLIO ASSISTANT</p>
              <h2 className={styles.title}>Ask Ashford AI</h2>
            </div>
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              ×
            </button>
          </header>

          <div className={styles.status} role="status">
            {knowledgeStatus?.status === 'ready' ? (
              <span className={styles.statusReady}>Knowledge base ready</span>
            ) : statusError ? (
              <>
                <span>Assistant is waking up or unavailable.</span>
                <button type="button" onClick={() => setStatusAttempt((attempt) => attempt + 1)}>
                  Check again
                </button>
              </>
            ) : knowledgeStatus?.status === 'not_ready' ? (
              <span>Assistant knowledge is not loaded yet. You can still try a question.</span>
            ) : (
              <span>Connecting to assistant…</span>
            )}
          </div>

          <div className={styles.messages} role="log" aria-label="Conversation" aria-live="polite">
            {messages.map((message) => {
              const sources =
                message.role === 'assistant' ? groupSources(message.sources ?? []) : [];
              return (
                <article
                  key={message.id}
                  className={`${styles.message} ${
                    message.role === 'user' ? styles.userMessage : styles.assistantMessage
                  }`}
                >
                  <div className={styles.markdown}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                  </div>
                  {sources.length > 0 && (
                    <details className={styles.sources}>
                      <summary>Sources ({sources.length})</summary>
                      <ul>
                        {sources.map((source) => (
                          <li key={`${source.document}-${source.page ?? 'document'}`}>
                            {source.excerpts.length > 0 ? (
                              <details className={styles.sourceDetails}>
                                <summary>
                                  {source.document}
                                  {source.page ? ` — Page ${source.page}` : ''}
                                </summary>
                                <div className={styles.sourceExcerpts}>
                                  {source.excerpts.map((excerpt) => <p key={excerpt}>{excerpt}</p>)}
                                </div>
                              </details>
                            ) : (
                              <span className={styles.sourceLabel}>
                                {source.document}
                                {source.page ? ` — Page ${source.page}` : ''}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </article>
              );
            })}
            {isSending && (
              <p className={styles.typing} role="status">
                Ashford AI is thinking…
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className={styles.composer} onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="assistant-question">
              Ask about Ashford's professional background
            </label>
            <textarea
              ref={inputRef}
              id="assistant-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Ask a question…"
              maxLength={4000}
              rows={2}
              disabled={isSending}
            />
            <button
              className={styles.sendButton}
              type="submit"
              disabled={!draft.trim() || isSending}
              aria-label="Send question"
            >
              Send <span aria-hidden="true">↑</span>
            </button>
            <p className={styles.disclaimer}>Answers are grounded in available portfolio documents.</p>
          </form>
        </section>
      )}

      <button
        type="button"
        className={styles.launcher}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="assistant-chat-panel"
        aria-label={isOpen ? 'Close Ashford AI assistant' : 'Open Ashford AI assistant'}
      >
        {isOpen ? <span aria-hidden="true">×</span> : <><span aria-hidden="true">✦</span> Ask AI</>}
      </button>
    </div>
  );
}
