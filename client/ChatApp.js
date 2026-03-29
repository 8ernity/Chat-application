import { useState, useEffect, useRef, useCallback } from "react";

const COLORS = {
  primary: "#00a884",
  primaryDark: "#008069",
  primaryLight: "#d9fdd3",
  bg: "#111b21",
  sidebar: "#111b21",
  panel: "#202c33",
  bubble: "#202c33",
  bubbleSent: "#005c4b",
  text: "#e9edef",
  textMuted: "#8696a0",
  border: "#2a3942",
  inputBg: "#2a3942",
  hover: "#2a3942",
  online: "#00a884",
  unread: "#00a884",
};

const LIGHT = {
  primary: "#00a884",
  primaryDark: "#008069",
  primaryLight: "#d9fdd3",
  bg: "#f0f2f5",
  sidebar: "#ffffff",
  panel: "#ffffff",
  bubble: "#ffffff",
  bubbleSent: "#d9fdd3",
  text: "#111b21",
  textMuted: "#667781",
  border: "#e9edef",
  inputBg: "#f0f2f5",
  hover: "#f5f6f6",
  online: "#00a884",
  unread: "#00a884",
};

const AVATARS = {
  me: { initials: "ME", color: "#00a884" },
  1: { initials: "AR", color: "#9c27b0" },
  2: { initials: "KS", color: "#2196f3" },
  3: { initials: "TM", color: "#ff5722" },
  4: { initials: "GC", color: "#4caf50" },
  5: { initials: "LW", color: "#e91e63" },
  6: { initials: "👥", color: "#ff9800", isGroup: true },
};

const USERS = [
  { id: 1, name: "Arjun Rao", status: "Hey there! I am using WhatsApp", online: true, lastSeen: null },
  { id: 2, name: "Kavya Singh", status: "Available", online: false, lastSeen: "today at 11:23 AM" },
  { id: 3, name: "Tanvir Mohammed", status: "Busy", online: true, lastSeen: null },
  { id: 4, name: "Girish Chand", status: "At the gym", online: false, lastSeen: "yesterday at 8:15 PM" },
  { id: 5, name: "Lakshmi Varma", status: "In a meeting", online: true, lastSeen: null },
  { id: 6, name: "Dev Squad 🚀", status: "Group · 6 members", online: false, isGroup: true },
];

const EMOJIS = ["❤️", "😂", "😮", "😢", "👍", "🙏"];

const INITIAL_MESSAGES = {
  1: [
    { id: 1, from: 1, text: "Hey! Did you review the PR I sent yesterday?", time: "10:15 AM", status: "read", reactions: [] },
    { id: 2, from: "me", text: "Yes! Left some comments. The auth flow looks solid but we need to handle the edge cases in the token refresh.", time: "10:18 AM", status: "read", reactions: [] },
    { id: 3, from: 1, text: "Got it, will fix those today. Also — are we still on for the standup at 2?", time: "10:21 AM", status: "read", reactions: [{ emoji: "👍", by: "me" }] },
    { id: 4, from: "me", text: "Yes, absolutely. See you then 👍", time: "10:22 AM", status: "read", reactions: [] },
    { id: 5, from: 1, text: "Perfect. Also check the deploy logs — something funky in prod", time: "10:35 AM", status: "delivered", reactions: [] },
  ],
  2: [
    { id: 1, from: 2, text: "Can you share the design files for the new dashboard?", time: "9:00 AM", status: "read", reactions: [] },
    { id: 2, from: "me", text: "Sure! Give me 10 min to export them from Figma.", time: "9:05 AM", status: "read", reactions: [] },
    { id: 3, from: 2, text: "No rush 😊 Also, loved the new color palette btw", time: "9:07 AM", status: "read", reactions: [{ emoji: "❤️", by: 2 }] },
    { id: 4, from: "me", text: "Thanks! Spent way too long on that 😅", time: "9:09 AM", status: "read", reactions: [] },
  ],
  3: [
    { id: 1, from: 3, text: "Server's down again. PostgreSQL connection pool exhausted.", time: "8:45 AM", status: "read", reactions: [] },
    { id: 2, from: "me", text: "On it. Was this after the migration?", time: "8:47 AM", status: "read", reactions: [] },
    { id: 3, from: 3, text: "Yes, exactly 2 mins after. Logs attached in Slack.", time: "8:48 AM", status: "read", reactions: [] },
    { id: 4, from: "me", text: "Rolled back the migration. Monitoring now.", time: "8:52 AM", status: "delivered", reactions: [{ emoji: "🙏", by: 3 }] },
  ],
  4: [
    { id: 1, from: 4, text: "How's the new project going?", time: "Yesterday", status: "read", reactions: [] },
    { id: 2, from: "me", text: "Going well! Launched MVP last week. Getting good initial feedback.", time: "Yesterday", status: "read", reactions: [] },
    { id: 3, from: 4, text: "That's awesome! Let's catch up soon over chai ☕", time: "Yesterday", status: "read", reactions: [{ emoji: "😂", by: "me" }] },
  ],
  5: [
    { id: 1, from: 5, text: "Quick question — what's the API rate limit for the new endpoint?", time: "Mon", status: "read", reactions: [] },
    { id: 2, from: "me", text: "100 requests/min per API key. We can bump it for enterprise plans.", time: "Mon", status: "read", reactions: [] },
    { id: 3, from: 5, text: "Perfect. That should be fine for our use case.", time: "Mon", status: "read", reactions: [] },
  ],
  6: [
    { id: 1, from: 1, text: "Hey everyone! Sprint planning in 30 mins 🚀", time: "10:00 AM", status: "read", reactions: [] },
    { id: 2, from: 3, text: "On it! Finishing up the DB schema first.", time: "10:05 AM", status: "read", reactions: [] },
    { id: 3, from: "me", text: "Be there in 5. Just doing a quick code review.", time: "10:15 AM", status: "read", reactions: [] },
    { id: 4, from: 2, text: "Same, coming soon 👍", time: "10:17 AM", status: "read", reactions: [{ emoji: "👍", by: "me" }] },
    { id: 5, from: 5, text: "All here now. Shall we start?", time: "10:30 AM", status: "delivered", reactions: [] },
  ],
};

const PREVIEWS = {
  1: { text: "check the deploy logs — something funky in prod", unread: 1 },
  2: { text: "Thanks! Spent way too long on that 😅", unread: 0 },
  3: { text: "Rolled back the migration. Monitoring now.", unread: 0 },
  4: { text: "That's awesome! Let's catch up soon over chai ☕", unread: 0 },
  5: { text: "Perfect. That should be fine for our use case.", unread: 0 },
  6: { text: "All here now. Shall we start?", unread: 2 },
};

function Avatar({ id, size = 40 }) {
  const av = AVATARS[id] || { initials: "?", color: "#888" };
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: av.color,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontWeight: 600, color: "#fff", flexShrink: 0,
      fontFamily: "sans-serif",
    }}>
      {av.isGroup ? "👥" : av.initials}
    </div>
  );
}

function StatusTicks({ status }) {
  const color = status === "read" ? "#53bdeb" : "#8696a0";
  if (status === "sent") return <span style={{ color: "#8696a0", fontSize: 14 }}>✓</span>;
  return <span style={{ color, fontSize: 14 }}>✓✓</span>;
}

function TypingIndicator({ c }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "8px 14px" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: "50%", background: c.textMuted,
          animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
        }} />
      ))}
    </div>
  );
}

export default function ChatApp() {
  const [dark, setDark] = useState(true);
  const [chats, setChats] = useState(INITIAL_MESSAGES);
  const [previews, setPreviews] = useState(PREVIEWS);
  const [activeChat, setActiveChat] = useState(null);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [search, setSearch] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [editingMsg, setEditingMsg] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  const [mobileSide, setMobileSide] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimer = useRef(null);

  const c = dark ? COLORS : LIGHT;

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chats, activeChat, typing]);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
      @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      @keyframes slideIn { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      ::-webkit-scrollbar { width: 5px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: rgba(134,150,160,0.4); border-radius: 4px; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const handleSelectChat = (id) => {
    setActiveChat(id);
    setMobileSide(false);
    setPreviews(p => ({ ...p, [id]: { ...p[id], unread: 0 } }));
    setShowInfo(false);
  };

  const simulateReply = useCallback((chatId) => {
    setTyping(true);
    const replies = [
      "Got it, thanks!",
      "Sure, let me check that.",
      "Makes sense 👍",
      "Can you elaborate a bit more?",
      "Sounds good to me!",
      "Let me look into that and get back to you.",
      "On it!",
      "Great point!",
    ];
    setTimeout(() => {
      setTyping(false);
      const reply = replies[Math.floor(Math.random() * replies.length)];
      const newMsg = { id: Date.now(), from: chatId, text: reply, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), status: "delivered", reactions: [] };
      setChats(prev => ({ ...prev, [chatId]: [...(prev[chatId] || []), newMsg] }));
      setPreviews(p => ({ ...p, [chatId]: { text: reply, unread: activeChat === chatId ? 0 : (p[chatId]?.unread || 0) + 1 } }));
    }, 1500 + Math.random() * 1000);
  }, [activeChat]);

  const sendMessage = useCallback(() => {
    const text = input.trim();
    if (!text || !activeChat) return;
    const isGroup = USERS.find(u => u.id === activeChat)?.isGroup;
    const newMsg = {
      id: Date.now(), from: "me", text: editingMsg ? text : text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "sent", reactions: [], edited: !!editingMsg,
    };
    if (editingMsg) {
      setChats(prev => ({ ...prev, [activeChat]: prev[activeChat].map(m => m.id === editingMsg ? { ...m, text, edited: true } : m) }));
      setEditingMsg(null);
    } else {
      setChats(prev => ({ ...prev, [activeChat]: [...(prev[activeChat] || []), newMsg] }));
      setPreviews(p => ({ ...p, [activeChat]: { text, unread: 0 } }));
      if (!isGroup) simulateReply(activeChat);
      else {
        setTimeout(() => {
          const groupRepliers = [1, 2, 3];
          const replier = groupRepliers[Math.floor(Math.random() * groupRepliers.length)];
          const groupReplies = ["Nice!", "Agree 💯", "Let's do it!", "I'll join in a bit", "Send me the link"];
          const replyText = groupReplies[Math.floor(Math.random() * groupReplies.length)];
          setChats(prev => ({ ...prev, [activeChat]: [...prev[activeChat], { id: Date.now() + 1, from: replier, text: replyText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), status: "delivered", reactions: [] }] }));
        }, 2000);
      }
    }
    setInput("");
  }, [input, activeChat, editingMsg, simulateReply]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    if (typingTimer.current) clearTimeout(typingTimer.current);
  };

  const addReaction = (chatId, msgId, emoji) => {
    setChats(prev => ({
      ...prev,
      [chatId]: prev[chatId].map(m => m.id === msgId ? {
        ...m,
        reactions: m.reactions.find(r => r.emoji === emoji && r.by === "me")
          ? m.reactions.filter(r => !(r.emoji === emoji && r.by === "me"))
          : [...m.reactions, { emoji, by: "me" }]
      } : m)
    }));
    setShowEmojiPicker(null);
  };

  const deleteMessage = (chatId, msgId) => {
    setChats(prev => ({ ...prev, [chatId]: prev[chatId].filter(m => m.id !== msgId) }));
    setContextMenu(null);
  };

  const filteredUsers = USERS.filter(u => u.name.toLowerCase().includes(search.toLowerCase()));
  const activeUser = USERS.find(u => u.id === activeChat);
  const msgs = chats[activeChat] || [];

  const totalUnread = Object.values(previews).reduce((a, p) => a + (p.unread || 0), 0);

  return (
    <div style={{ display: "flex", height: "100vh", width: "100%", background: c.bg, fontFamily: "'Segoe UI', system-ui, sans-serif", overflow: "hidden", position: "relative" }}
      onClick={() => { setContextMenu(null); setShowEmojiPicker(null); }}>

      {/* Sidebar */}
      <div style={{
        width: isMobile ? (activeChat && !mobileSide ? 0 : "100%") : (activeChat && !mobileSide ? 0 : 360),
        minWidth: isMobile ? (activeChat && !mobileSide ? 0 : "100%") : (activeChat && !mobileSide ? 0 : 360),
        display: "flex", flexDirection: "column", background: c.sidebar,
        borderRight: `1px solid ${c.border}`, transition: "all 0.2s", overflow: "hidden",
      }}>
        {/* Sidebar Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: c.panel, height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Avatar id="me" size={40} />
            <span style={{ fontSize: 16, fontWeight: 600, color: c.text }}>ChatApp</span>
            {totalUnread > 0 && (
              <div style={{ background: c.unread, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 6px", borderRadius: 10, minWidth: 18, textAlign: "center" }}>
                {totalUnread}
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setDark(!dark)} style={{ background: "none", border: "none", cursor: "pointer", color: c.textMuted, fontSize: 18, padding: 8, borderRadius: "50%", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = c.hover}
              onMouseLeave={e => e.currentTarget.style.background = "none"}>
              {dark ? "☀️" : "🌙"}
            </button>
          </div>
        </div>

        {/* Search */}
        <div style={{ padding: "8px 12px", background: c.sidebar }}>
          <div style={{ display: "flex", alignItems: "center", background: c.inputBg, borderRadius: 8, padding: "8px 12px", gap: 8 }}>
            <span style={{ color: c.textMuted, fontSize: 16 }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search or start new chat"
              style={{ background: "none", border: "none", outline: "none", color: c.text, fontSize: 14, width: "100%", }}
            />
          </div>
        </div>

        {/* Chat List */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {filteredUsers.map(user => {
            const preview = previews[user.id] || {};
            const isActive = activeChat === user.id;
            return (
              <div key={user.id} onClick={() => handleSelectChat(user.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "10px 16px",
                  background: isActive ? c.hover : "transparent", cursor: "pointer",
                  borderBottom: `1px solid ${c.border}`, transition: "background 0.15s",
                  animation: "slideIn 0.3s ease",
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = c.hover; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
              >
                <div style={{ position: "relative" }}>
                  <Avatar id={user.id} size={48} />
                  {user.online && !user.isGroup && (
                    <div style={{ position: "absolute", bottom: 2, right: 2, width: 12, height: 12, borderRadius: "50%", background: c.online, border: `2px solid ${c.sidebar}` }} />
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontWeight: 600, fontSize: 15, color: c.text }}>{user.name}</span>
                    <span style={{ fontSize: 11, color: preview.unread ? c.primary : c.textMuted }}>
                      {user.id === 1 ? "10:35 AM" : user.id === 2 ? "9:09 AM" : user.id === 3 ? "8:52 AM" : user.id === 4 ? "Yesterday" : user.id === 5 ? "Mon" : "10:30 AM"}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
                    <span style={{ fontSize: 13, color: c.textMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 200 }}>
                      {preview.text || user.status}
                    </span>
                    {preview.unread > 0 && (
                      <div style={{ background: c.unread, color: "#fff", fontSize: 11, fontWeight: 700, padding: "1px 6px", borderRadius: 10, minWidth: 18, textAlign: "center", flexShrink: 0 }}>
                        {preview.unread}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Window */}
      {activeChat ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", background: dark ? "#0b141a" : "#efeae2", position: "relative" }}>
          {/* Chat Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: c.panel, height: 60, borderBottom: `1px solid ${c.border}`, zIndex: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => { setMobileSide(true); setActiveChat(null); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: c.textMuted, fontSize: 20, padding: 4, display: "flex" }}>
                ←
              </button>
              <div style={{ cursor: "pointer" }} onClick={() => setShowInfo(!showInfo)}>
                <Avatar id={activeUser?.id} size={40} />
              </div>
              <div onClick={() => setShowInfo(!showInfo)} style={{ cursor: "pointer" }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: c.text }}>{activeUser?.name}</div>
                <div style={{ fontSize: 12, color: activeUser?.online ? c.online : c.textMuted }}>
                  {typing ? "typing..." : activeUser?.online ? "online" : activeUser?.lastSeen ? `last seen ${activeUser.lastSeen}` : activeUser?.status}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {["🔍", "⋮"].map(icon => (
                <button key={icon} style={{ background: "none", border: "none", cursor: "pointer", color: c.textMuted, fontSize: 18, padding: 8, borderRadius: "50%" }}
                  onMouseEnter={e => e.currentTarget.style.background = c.hover}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}>
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Area */}
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 8%", display: "flex", flexDirection: "column", gap: 2 }}
            onClick={() => { setContextMenu(null); setShowEmojiPicker(null); }}>

            {/* Date marker */}
            <div style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}>
              <span style={{ background: dark ? "rgba(11,20,26,0.9)" : "rgba(255,255,255,0.95)", color: c.textMuted, fontSize: 12, padding: "4px 12px", borderRadius: 8 }}>
                Today
              </span>
            </div>

            {msgs.map((msg, idx) => {
              const isMe = msg.from === "me";
              const showAvatar = !isMe && (idx === 0 || msgs[idx - 1]?.from !== msg.from);
              const senderUser = !isMe ? USERS.find(u => u.id === msg.from) : null;

              return (
                <div key={msg.id} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start", marginBottom: 2, animation: "fadeIn 0.2s ease" }}>
                  {!isMe && (
                    <div style={{ width: 28, marginRight: 6, flexShrink: 0 }}>
                      {showAvatar && <Avatar id={msg.from} size={28} />}
                    </div>
                  )}
                  <div style={{ maxWidth: "65%", position: "relative" }}>
                    {activeUser?.isGroup && showAvatar && senderUser && (
                      <div style={{ fontSize: 12, fontWeight: 600, color: AVATARS[msg.from]?.color || c.primary, marginBottom: 2, paddingLeft: 4 }}>
                        {senderUser.name}
                      </div>
                    )}
                    <div
                      onContextMenu={e => { e.preventDefault(); setContextMenu({ x: e.clientX, y: e.clientY, msgId: msg.id, chatId: activeChat, isMe }); }}
                      style={{
                        background: isMe ? c.bubbleSent : c.bubble,
                        color: c.text, padding: "7px 12px", borderRadius: isMe ? "12px 2px 12px 12px" : "2px 12px 12px 12px",
                        fontSize: 14, lineHeight: 1.5, cursor: "default", position: "relative",
                        boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
                      }}>
                      {msg.text}
                      {msg.edited && <span style={{ fontSize: 11, color: c.textMuted, marginLeft: 6, fontStyle: "italic" }}>edited</span>}
                      <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end", marginTop: 2 }}>
                        <span style={{ fontSize: 11, color: c.textMuted }}>{msg.time}</span>
                        {isMe && <StatusTicks status={msg.status} />}
                      </div>

                      {/* Emoji Reactions */}
                      {msg.reactions.length > 0 && (
                        <div style={{ position: "absolute", bottom: -12, right: isMe ? 8 : "auto", left: isMe ? "auto" : 8, display: "flex", gap: 2 }}>
                          {Object.entries(msg.reactions.reduce((acc, r) => { acc[r.emoji] = (acc[r.emoji] || 0) + 1; return acc; }, {})).map(([emoji, count]) => (
                            <span key={emoji} onClick={() => addReaction(activeChat, msg.id, emoji)}
                              style={{ background: dark ? "#2a3942" : "#fff", border: `1px solid ${c.border}`, borderRadius: 12, padding: "1px 5px", fontSize: 12, cursor: "pointer" }}>
                              {emoji}{count > 1 ? ` ${count}` : ""}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Reaction picker on hover */}
                    <div style={{ position: "absolute", top: -32, [isMe ? "right" : "left"]: 0, display: showEmojiPicker === msg.id ? "flex" : "none", background: dark ? "#233138" : "#fff", borderRadius: 20, padding: "4px 8px", gap: 6, boxShadow: "0 2px 10px rgba(0,0,0,0.3)", zIndex: 100 }}>
                      {EMOJIS.map(em => (
                        <span key={em} onClick={e => { e.stopPropagation(); addReaction(activeChat, msg.id, em); }}
                          style={{ fontSize: 18, cursor: "pointer", transition: "transform 0.1s" }}
                          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.3)"}
                          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
                          {em}
                        </span>
                      ))}
                    </div>

                    <div onClick={e => { e.stopPropagation(); setShowEmojiPicker(showEmojiPicker === msg.id ? null : msg.id); }}
                      style={{ position: "absolute", top: 4, [isMe ? "left" : "right"]: -28, opacity: 0, transition: "opacity 0.2s", cursor: "pointer", color: c.textMuted, fontSize: 16 }}
                      className="react-btn"
                      onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                      onMouseLeave={e => e.currentTarget.style.opacity = "0"}>
                      🙂
                    </div>
                  </div>
                </div>
              );
            })}

            {typing && (
              <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 2 }}>
                <div style={{ width: 28, marginRight: 6 }} />
                <div style={{ background: c.bubble, borderRadius: "2px 12px 12px 12px", animation: "fadeIn 0.2s ease" }}>
                  <TypingIndicator c={c} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Edit Banner */}
          {editingMsg && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: dark ? "#1d2b34" : "#f0f2f5", padding: "8px 16px", borderTop: `1px solid ${c.border}` }}>
              <div>
                <div style={{ fontSize: 12, color: c.primary, fontWeight: 600 }}>Edit Message</div>
                <div style={{ fontSize: 13, color: c.textMuted }}>{msgs.find(m => m.id === editingMsg)?.text?.slice(0, 50)}...</div>
              </div>
              <button onClick={() => { setEditingMsg(null); setInput(""); }} style={{ background: "none", border: "none", cursor: "pointer", color: c.textMuted, fontSize: 20 }}>✕</button>
            </div>
          )}

          {/* Input Area */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px", background: c.panel, borderTop: `1px solid ${c.border}` }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: c.textMuted, fontSize: 22, padding: 8 }}>😊</button>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: c.textMuted, fontSize: 22, padding: 8 }}>📎</button>
            <div style={{ flex: 1, background: c.inputBg, borderRadius: 20, padding: "10px 16px", display: "flex", alignItems: "center" }}>
              <input
                ref={inputRef}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Type a message"
                style={{ background: "none", border: "none", outline: "none", color: c.text, fontSize: 14, width: "100%", }}
              />
            </div>
            <button onClick={sendMessage}
              style={{
                width: 48, height: 48, borderRadius: "50%", background: input.trim() ? c.primary : c.panel,
                border: input.trim() ? "none" : `1px solid ${c.border}`,
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, color: input.trim() ? "#fff" : c.textMuted, transition: "all 0.2s", flexShrink: 0,
              }}>
              {input.trim() ? "➤" : "🎤"}
            </button>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: dark ? "#0b141a" : "#f8f9fa", gap: 16 }}>
          <div style={{ fontSize: 64 }}>💬</div>
          <div style={{ fontSize: 24, fontWeight: 300, color: c.text }}>ChatApp Web</div>
          <div style={{ fontSize: 14, color: c.textMuted, textAlign: "center", maxWidth: 380, lineHeight: 1.6 }}>
            Send and receive messages without keeping your phone online.<br />
            Select a chat to start messaging.
          </div>
          <div style={{ width: 200, height: 1, background: c.border, margin: "8px 0" }} />
          <div style={{ fontSize: 13, color: c.textMuted, display: "flex", alignItems: "center", gap: 6 }}>
            🔒 End-to-end encrypted
          </div>
        </div>
      )}

      {/* Contact Info Panel */}
      {showInfo && activeUser && (
        <div style={{ width: 320, background: c.sidebar, borderLeft: `1px solid ${c.border}`, display: "flex", flexDirection: "column", animation: "slideIn 0.2s ease" }}>
          <div style={{ padding: "16px", background: c.panel, display: "flex", alignItems: "center", gap: 12, borderBottom: `1px solid ${c.border}` }}>
            <button onClick={() => setShowInfo(false)} style={{ background: "none", border: "none", cursor: "pointer", color: c.textMuted, fontSize: 20 }}>✕</button>
            <span style={{ fontSize: 15, fontWeight: 600, color: c.text }}>Contact info</span>
          </div>
          <div style={{ flex: 1, overflowY: "auto" }}>
            <div style={{ padding: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, borderBottom: `1px solid ${c.border}` }}>
              <Avatar id={activeUser.id} size={80} />
              <div style={{ fontSize: 20, fontWeight: 600, color: c.text }}>{activeUser.name}</div>
              <div style={{ fontSize: 13, color: activeUser.online ? c.online : c.textMuted }}>
                {activeUser.online ? "online" : activeUser.lastSeen ? `last seen ${activeUser.lastSeen}` : activeUser.status}
              </div>
            </div>
            <div style={{ padding: 16, borderBottom: `1px solid ${c.border}` }}>
              <div style={{ fontSize: 12, color: c.primary, fontWeight: 600, marginBottom: 8 }}>ABOUT</div>
              <div style={{ fontSize: 14, color: c.text }}>{activeUser.status}</div>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 12, color: c.primary, fontWeight: 600, marginBottom: 8 }}>MEDIA, LINKS, AND DOCS</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4 }}>
                {["📷", "🎥", "📄", "🎵", "🖼️", "📎"].map((icon, i) => (
                  <div key={i} style={{ aspectRatio: "1", background: c.hover, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, cursor: "pointer" }}>
                    {icon}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Context Menu */}
      {contextMenu && (
        <div onClick={e => e.stopPropagation()}
          style={{ position: "fixed", top: contextMenu.y, left: contextMenu.x, background: dark ? "#233138" : "#fff", borderRadius: 8, boxShadow: "0 4px 20px rgba(0,0,0,0.3)", zIndex: 1000, minWidth: 150, overflow: "hidden" }}>
          {[
            { label: "React", icon: "😊", action: () => { setShowEmojiPicker(contextMenu.msgId); setContextMenu(null); } },
            ...(contextMenu.isMe ? [
              { label: "Edit", icon: "✏️", action: () => { const msg = msgs.find(m => m.id === contextMenu.msgId); setInput(msg?.text || ""); setEditingMsg(contextMenu.msgId); setContextMenu(null); inputRef.current?.focus(); } },
              { label: "Delete", icon: "🗑️", action: () => deleteMessage(contextMenu.chatId, contextMenu.msgId), danger: true },
            ] : []),
            { label: "Copy text", icon: "📋", action: () => { const msg = msgs.find(m => m.id === contextMenu.msgId); navigator.clipboard?.writeText(msg?.text || ""); setContextMenu(null); } },
          ].map(item => (
            <div key={item.label} onClick={item.action}
              style={{ padding: "12px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: item.danger ? "#e74c3c" : c.text, transition: "background 0.1s" }}
              onMouseEnter={e => e.currentTarget.style.background = c.hover}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <span>{item.icon}</span> {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
