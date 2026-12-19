"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatAction, ChatFlowId, ChatMenu, ChatMessage, ChatResponse } from "@/lib/chat/types";

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I am the Verlin Labs assistant for **Classes 6-12 students, parents and schools**.\n\nPick what you would like to do below, or type a question.",
};

const DEFAULT_ACTIONS: ChatAction[] = [
  { label: "Book a Free Live Session", kind: "flow", target: "book" },
  { label: "Start Free Course", kind: "flow", target: "course" },
];

export type ChatStep = "categories" | "questions" | "answered" | "chat";

export function useChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [loading, setLoading] = useState(false);
  const [menu, setMenu] = useState<ChatMenu | null>(null);
  const [menuError, setMenuError] = useState(false);
  const [llmEnabled, setLlmEnabled] = useState(false);
  const [modelLabel, setModelLabel] = useState<string | null>(null);
  const [step, setStep] = useState<ChatStep>("categories");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [flow, setFlow] = useState<ChatFlowId | null>(null);
  const idRef = useRef(1);

  useEffect(() => {
    let cancelled = false;

    async function loadMenu() {
      try {
        const res = await fetch("/api/chat");
        if (!res.ok) throw new Error("Failed to load menu");
        const data = (await res.json()) as ChatMenu;
        if (!cancelled) {
          setMenu(data);
          setMenuError(false);
          const enabled = Boolean(data.llmEnabled);
          setLlmEnabled(enabled);
          setModelLabel(enabled ? data.modelLabel || data.model || "AI" : null);
        }
      } catch {
        if (!cancelled) setMenuError(true);
      }
    }

    void loadMenu();
    return () => {
      cancelled = true;
    };
  }, []);

  const openFlow = useCallback((next: ChatFlowId) => setFlow(next), []);
  const closeFlow = useCallback(() => setFlow(null), []);

  const selectCategory = useCallback((category: string) => {
    setFlow(null);
    setSelectedCategory(category);
    setStep("questions");
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${idRef.current++}`,
        role: "user",
        content: category,
      },
      {
        id: `assistant-${idRef.current++}`,
        role: "assistant",
        content: `Pick a question about **${category}**, or type your own:`,
      },
    ]);
  }, []);

  const pushError = useCallback(() => {
    setMessages((prev) => [
      ...prev,
      {
        id: `error-${idRef.current++}`,
        role: "assistant",
        content: "Something went wrong. You can still book the free session or start the free course below.",
        actions: DEFAULT_ACTIONS,
      },
    ]);
  }, []);

  const selectQuestion = useCallback(
    async (entryId: string, question: string) => {
      if (loading) return;
      setFlow(null);

      setMessages((prev) => [
        ...prev,
        {
          id: `user-${idRef.current++}`,
          role: "user",
          content: question,
        },
      ]);
      setLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ entryId }),
        });

        if (!res.ok) {
          throw new Error("Request failed");
        }

        const data = (await res.json()) as ChatResponse;
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${idRef.current++}`,
            role: "assistant",
            content: data.answer,
            links: data.links,
            suggestions: data.suggestions,
            actions: data.actions && data.actions.length > 0 ? data.actions : DEFAULT_ACTIONS,
          },
        ]);
        setStep("answered");
      } catch {
        pushError();
      } finally {
        setLoading(false);
      }
    },
    [loading, pushError]
  );

  const sendMessage = useCallback(
    async (text?: string) => {
      const message = (text ?? draft).trim();
      if (!message || loading) return;
      setFlow(null);

      setDraft("");
      setMessages((prev) => [
        ...prev,
        {
          id: `user-${idRef.current++}`,
          role: "user",
          content: message,
        },
      ]);
      setLoading(true);
      setStep("chat");

      try {
        const history = messages
          .filter((m) => m.id !== "welcome")
          .slice(-6)
          .map((m) => ({ role: m.role, content: m.content }));

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message, history }),
        });

        if (!res.ok) {
          throw new Error("Request failed");
        }

        const data = (await res.json()) as ChatResponse;
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${idRef.current++}`,
            role: "assistant",
            content: data.answer,
            links: data.links,
            suggestions: data.suggestions,
            actions: data.actions && data.actions.length > 0 ? data.actions : DEFAULT_ACTIONS,
          },
        ]);
        setStep("answered");
      } catch {
        pushError();
      } finally {
        setLoading(false);
      }
    },
    [draft, loading, messages, pushError]
  );

  const backToCategories = useCallback(() => {
    setFlow(null);
    setStep("categories");
    setSelectedCategory(null);
    setMessages((prev) => [
      ...prev,
      {
        id: `assistant-${idRef.current++}`,
        role: "assistant",
        content: "What would you like to do next? Pick an option below, browse topics, or type a question.",
      },
    ]);
  }, []);

  const showMoreQuestions = useCallback(() => {
    if (!selectedCategory) return;
    setFlow(null);
    setStep("questions");
    setMessages((prev) => [
      ...prev,
      {
        id: `assistant-${idRef.current++}`,
        role: "assistant",
        content: `More questions about **${selectedCategory}**:`,
      },
    ]);
  }, [selectedCategory]);

  const reset = useCallback(() => {
    setMessages([WELCOME]);
    setStep("categories");
    setSelectedCategory(null);
    setDraft("");
    setFlow(null);
  }, []);

  return {
    messages,
    loading,
    menu,
    menuError,
    llmEnabled,
    modelLabel,
    step,
    selectedCategory,
    draft,
    setDraft,
    flow,
    openFlow,
    closeFlow,
    selectCategory,
    selectQuestion,
    sendMessage,
    backToCategories,
    showMoreQuestions,
    reset,
  };
}
