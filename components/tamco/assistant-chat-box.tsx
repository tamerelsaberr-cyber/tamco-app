"use client";

import { X, Send, Volume2, VolumeX, Mic, MicOff, Globe } from "lucide-react";
import { ASSISTANT_LANGUAGES, LangCode, Message } from "./assistant-logic";

interface AssistantChatBoxProps {
  messages: Message[];
  selectedLang: LangCode;
  onSelectLang: (lang: LangCode) => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  isListening: boolean;
  onToggleMic: () => void;
  input: string;
  onInputChange: (val: string) => void;
  onSend: (text: string) => void;
  onSpeak: (text: string, lang: LangCode) => void;
  onClose: () => void;
}

export function AssistantChatBox({
  messages,
  selectedLang,
  onSelectLang,
  voiceEnabled,
  onToggleVoice,
  isListening,
  onToggleMic,
  input,
  onInputChange,
  onSend,
  onSpeak,
  onClose,
}: AssistantChatBoxProps) {
  return (
    <div className="fixed bottom-36 left-4 z-50 w-80 max-w-full bg-white text-[#3D2414] rounded-2xl shadow-2xl border border-[#D4AF37]/60 overflow-hidden flex flex-col">
      <div className="bg-gradient-to-r from-[#1A2634] to-[#2C1A0E] text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <img
            src="/tamco-ai-logo.png"
            alt="TAMCO AI"
            className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]"
          />
          <div>
            <h4 className="text-xs font-extrabold text-[#F5D77F]">TAMCO AI ASSISTANT</h4>
            <p className="text-xs text-white/80">Multilingual Text & Voice</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleVoice}
            title={voiceEnabled ? "Mute Voice" : "Enable Voice"}
            className="p-1.5 rounded-full hover:bg-white/15 text-[#F5D77F]"
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-white/50" />}
          </button>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-white/15">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F4] px-3 py-1.5 border-b border-[#E6DCD3] flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6B5344]">
          <Globe className="w-3 h-3 text-[#C88A4B]" />
        </span>
        <div className="flex items-center gap-1 overflow-x-auto">
          {ASSISTANT_LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => onSelectLang(l.code)}
              className={`px-2 py-0.5 rounded text-xs font-bold transition ${
                selectedLang === l.code
                  ? "bg-[#3D2414] text-white"
                  : "bg-white text-[#5C3A21] border border-[#E6DCD3]"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 h-56 overflow-y-auto space-y-2.5 bg-[#FAF7F4]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            dir={msg.lang === "ar-EG" ? "rtl" : "ltr"}
            className={`p-2.5 rounded-xl text-xs whitespace-pre-line leading-relaxed ${
              msg.sender === "ai"
                ? "bg-white border border-[#E6DCD3] text-[#3D2414]"
                : "bg-[#5C3A21] text-white"
            }`}
          >
            <div>{msg.text}</div>
            {msg.sender === "ai" && (
              <button
                type="button"
                onClick={() => onSpeak(msg.text, msg.lang as LangCode)}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#C88A4B] hover:text-[#3D2414]"
              >
                <Volume2 className="w-3 h-3" />
                <span>Listen</span>
              </button>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSend(input);
        }}
        className="p-2.5 bg-white border-t border-[#E6DCD3] flex items-center gap-1.5"
      >
        <button
          type="button"
          onClick={onToggleMic}
          className={`p-2 rounded-xl border transition ${
            isListening
              ? "bg-red-600 text-white border-red-600 animate-pulse"
              : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3] hover:border-[#C88A4B]"
          }`}
        >
          {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
        </button>
        <input
          type="text"
          dir={selectedLang === "ar-EG" ? "rtl" : "ltr"}
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Type or tap mic..."
          className="flex-1 bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-1.5 text-xs outline-none"
        />
        <button type="submit" className="p-2 rounded-xl bg-[#C88A4B] text-white hover:bg-[#5C3A21]">
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
