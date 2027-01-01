"use client";

import { useState, useRef } from "react";
import {
  LangCode,
  Message,
  detectLanguage,
  generateMultilingualReply,
  speakAssistantText,
} from "./assistant-logic";
import { AssistantChatBox } from "./assistant-chat-box";

export function TamcoAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState<LangCode>("ar-EG");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      lang: "en-US",
      text: "Welcome to TAMCO AI! Ask in any language (text or voice) for furniture sizing, wood specs & Damietta craftsmanship.",
    },
  ]);

  const recognitionRef = useRef<any>(null);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const detected = detectLanguage(trimmed, selectedLang);
    setSelectedLang(detected);
    const reply = generateMultilingualReply(trimmed, detected);

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", lang: detected, text: trimmed },
      { id: `a-${Date.now() + 1}`, sender: "ai", lang: detected, text: reply },
    ]);
    setInput("");
    speakAssistantText(reply, detected, voiceEnabled);
  };

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = selectedLang;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event?.results?.item?.(0)?.item?.(0)?.transcript || "";
      if (transcript) sendMessage(transcript);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="TAMCO AI Assistant"
        className="fixed bottom-16 left-3 sm:bottom-20 sm:left-4 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#3D2414] to-[#C88A4B] text-white shadow-md border-2 border-white/90 opacity-90 hover:opacity-100 flex items-center justify-center hover:scale-105 transition-all"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 sm:w-6 sm:h-6 text-[#F9F6F0]">
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
        </svg>
        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
      </button>

      {isOpen && (
        <AssistantChatBox
          messages={messages}
          selectedLang={selectedLang}
          onSelectLang={setSelectedLang}
          voiceEnabled={voiceEnabled}
          onToggleVoice={() => {
            if (voiceEnabled && typeof window !== "undefined") window.speechSynthesis?.cancel();
            setVoiceEnabled((v) => !v);
          }}
          isListening={isListening}
          onToggleMic={toggleVoiceInput}
          input={input}
          onInputChange={setInput}
          onSend={sendMessage}
          onSpeak={(txt, lng) => speakAssistantText(txt, lng, voiceEnabled)}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}