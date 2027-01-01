"use client";

import React, { useState } from "react";

export interface InboxMessage {
  id: string;
  sender: string;
  section: string;
  subject: string;
  body: string;
  time: string;
  read: boolean;
  reply?: string;
}

export function AdminInbox({
  messages,
  isSuperAdmin,
  activeSender,
  onSend,
  onMarkRead,
  onReply,
}: {
  messages: InboxMessage[];
  isSuperAdmin: boolean;
  activeSender: string;
  onSend: (subject: string, body: string) => void;
  onMarkRead: (id: string) => void;
  onReply: (id: string, replyText: string) => void;
}) {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const unreadCount = messages.filter((m) => !m.read).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    onSend(subject.trim(), body.trim());
    setSubject("");
    setBody("");
  };

  return (
    <div className="space-y-4 rounded-xl border border-[#d4b16a]/30 bg-[#fffdf9] p-4 text-sm font-bold">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-[#754E1A]]">
          صندوق البريد الإداري الداخلي ({unreadCount} غير مقروءة)
        </h3>
        <span className="text-[11px] text[#1C120C]/60">المستخدم: {activeSender}</span>
      </div>

      {/* نموذج إرسال رسالة داخلية للمدير */}
      <form onSubmit={handleSubmit} className="space-y-2 rounded-lg bg-[#f7f3eb] p-3">
        <p className="font-semibold text[#1C120C]/85">إرسال رسالة أو مذكرة إلى بريد الإدارة:</p>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="موضوع الرسالة (مثلاً: طلب اعتماد تسعير غرفة نوم)..."
          required
          className="w-full rounded-lg bg-[#fffdf9] px-3 py-2 text-sm font-bold text[#1C120C] focus:outline-none"
        />
        <textarea
          rows={2}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="اكتب تفاصيل الرسالة أو الملاحظة للمدير العام..."
          required
          className="w-full rounded-lg bg-[#fffdf9] px-3 py-2 text-sm font-bold text[#1C120C] focus:outline-none"
        />
        <button
  type="submit"
  style={{ backgroundColor: "#996515", color: "#FFFDF9" }}
  className="rounded-full px-4 py-1.5 text-sm font-bold shadow-sm transition-colors hover:opacity-90"
>
  إرسال إلى بريد المدير
</button>
      </form>

      {/* قائمة الرسائل الواردة */}
      {messages.length === 0 ? (
        <p className="text[#1C120C]/50">صندوق البريد فارغ حالياً.</p>
      ) : (
        <ul className="space-y-2.5">
          {messages.map((msg) => (
            <li
              key={msg.id}
              className={`rounded-lg border p-3 ${
                msg.read
                  ? "border-white/10 bg-[#f7f3eb]/70"
                  : "border-[#f9e7a0]/40 bg-[#f7f3eb]"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-[#754E1A]]">{msg.subject}</span>
                  <span className="mr-2 text-[10px] text[#1C120C]/60">
                    من: {msg.sender} • {msg.time}
                  </span>
                </div>
                {isSuperAdmin && !msg.read && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(msg.id)}
                    className="rounded bg-emerald-700 px-2.5 py-1 text-[10px] font-bold text[#1C120C]"
                  >
                    تحديد كمقروءة
                  </button>
                )}
              </div>

              <p className="mt-1.5 text[#1C120C]/85">{msg.body}</p>

              {msg.reply && (
                <p className="mt-2 rounded bg-[#fffdf9] px-2.5 py-1.5 text-[11px] text-[#754E1A]]">
                  <strong>رد المدير العام:</strong> {msg.reply}
                </p>
              )}

              {isSuperAdmin && !msg.reply && (
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={replyDrafts[msg.id] || ""}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [msg.id]: e.target.value }))
                    }
                    placeholder="اكتب رداً للموظف..."
                    className="flex-1 rounded bg-[#fffdf9] px-2.5 py-1 text-[11px] text[#1C120C] focus:outline-none"
                  />
                <button
  type="submit"
  style={{ backgroundColor: "#B8860B", color: "#FFFDF9" }}
  className="rounded-xl px-5 py-2.5 text-sm font-extrabold shadow-sm transition-opacity hover:opacity-90"
>
  إرسال إلى بريد المدير
</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}