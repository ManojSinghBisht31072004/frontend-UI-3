import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, Send, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  assistantService,
  SUGGESTED_ASSISTANT_PROMPTS,
} from '@/services/assistantService';
import { readStorage, writeStorage } from '@/services/storage';
import type { ChatMessage } from '@/types/logistics';

const CHAT_STORAGE_KEY = 'assistant_messages';

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'msg-welcome',
    role: 'assistant',
    content:
      'Ask a question about shipments, pending document approvals, or workflow exceptions. Responses below are generated from the workspace sample dataset.',
    timestamp: '09:00',
    highlights: [
      { label: 'Documents', value: 'Review queue', route: '/documents' },
      { label: 'Shipments', value: 'All records', route: '/shipments' },
    ],
  },
];

export const AIAssistantPage: React.FC = () => {
  const navigate = useNavigate();
  const { shipments, documents, activityLogs } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    readStorage<ChatMessage[]>(CHAT_STORAGE_KEY, INITIAL_CHAT)
  );
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    writeStorage(CHAT_STORAGE_KEY, messages);
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendQuery = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    try {
      const reply = await assistantService.ask(trimmed, {
        shipments,
        documents,
        logs: activityLogs,
      });
      setMessages((prev) => [...prev, reply]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleClearChat = () => {
    setMessages(INITIAL_CHAT);
    writeStorage(CHAT_STORAGE_KEY, INITIAL_CHAT);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#172033]">AI Assistant</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Query sample shipment and document records in plain language (demo assistant).
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearChat}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8EAF0] bg-white px-3 py-1.5 text-xs font-medium text-[#64748B] hover:text-[#172033] self-start cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear chat</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-3">
          <h2 className="text-xs font-semibold text-indigo-950">Suggested prompts</h2>
          <div className="space-y-2">
            {SUGGESTED_ASSISTANT_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isThinking}
                onClick={() => sendQuery(prompt)}
                className="w-full text-left rounded-lg border border-indigo-100 bg-white px-3 py-2 text-xs text-[#172033] hover:border-[#3B82F6] hover:bg-sky-50/40 transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </aside>

        <section className="lg:col-span-8 rounded-xl border border-[#E8EAF0] bg-white flex flex-col h-[560px] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#E8EAF0] bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#172033]">Operations Query</span>
            <span className="text-[11px] text-[#64748B]">
              Demo dataset ({shipments.length} shipments · {documents.length} documents)
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-xl px-4 py-3 text-xs leading-relaxed ${
                      isUser
                        ? 'bg-[#3B82F6] text-white'
                        : 'border border-[#E8EAF0] bg-slate-50 text-[#172033]'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.content}</p>

                    {!isUser && msg.highlights && msg.highlights.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-[#E8EAF0] flex flex-wrap gap-2">
                        {msg.highlights.map((h) => (
                          <button
                            key={h.label}
                            type="button"
                            onClick={() => h.route && navigate(h.route)}
                            className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#3B82F6] hover:bg-sky-50 cursor-pointer"
                          >
                            <span>
                              {h.label}: {h.value}
                            </span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        ))}
                      </div>
                    )}

                    <p
                      className={`mt-1.5 text-[10px] font-mono ${
                        isUser ? 'text-blue-100 text-right' : 'text-[#64748B]'
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}

            {isThinking && (
              <div className="flex items-center gap-2 text-xs text-[#64748B]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#3B82F6]" />
                <span>Searching demo workspace...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
            className="p-3.5 border-t border-[#E8EAF0] bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about shipments, missing documents, or pending approvals..."
              className="flex-1 rounded-lg border border-[#E8EAF0] bg-slate-50 px-3 py-2 text-xs text-[#172033] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isThinking}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#2563EB] disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
