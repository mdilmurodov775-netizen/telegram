"use strict";

/* =========================================
   TELEGRAM CLONE — DEMO MESSENGER
   ========================================= */

const $ = (selector) => document.querySelector(selector);

const STORAGE_KEY = "telegram_clone_data_v1";

const defaultChats = [
  {
    id: "ali",
    name: "Ali",
    avatar: "A",
    color: "#3296d3",
    online: true,
    group: false,
    unread: 2,
    pinned: true,
    archived: false,
    messages: [
      { id: 1, from: "them", text: "Salom! Qalaysan? 😊", time: "09:20" },
      { id: 2, from: "me", text: "Salom, yaxshi rahmat! O'zingchi?", time: "09:22" },
      { id: 3, from: "them", text: "Men ham yaxshiman. Bugun uchrashamizmi?", time: "09:24" }
    ]
  },
  {
    id: "vali",
    name: "Vali",
    avatar: "V",
    color: "#e49b48",
    online: false,
    group: false,
    unread: 0,
    pinned: false,
    archived: false,
    messages: [
      { id: 1, from: "them", text: "Yangi loyihani ko'rdingmi?", time: "10:15" },
      { id: 2, from: "me", text: "Ha, juda zo'r chiqibdi!", time: "10:18" }
    ]
  },
  {
    id: "friends",
    name: "Do‘stlar guruhi",
    avatar: "👥",
    color: "#8d73cb",
    online: true,
    group: true,
    unread: 5,
    pinned: true,
    archived: false,
    messages: [
      { id: 1, from: "them", sender: "Ali", text: "Hammaga salom!", time: "11:00" },
      { id: 2, from: "them", sender: "Vali", text: "Bugun futbol bormi?", time: "11:02" },
      { id: 3, from: "me", text: "Ha, kechqurun!", time: "11:05" }
    ]
  },
  {
    id: "developers",
    name: "Dasturchilar",
    avatar: "💻",
    color: "#368c85",
    online: true,
    group: true,
    unread: 0,
    pinned: false,
    archived: false,
    messages: [
      { id: 1, from: "them", sender: "Admin", text: "Bugun JavaScript bo‘yicha yangi dars joylandi.", time: "12:10" },
      { id: 2, from: "them", sender: "Aziz", text: "Rahmat, ko‘rib chiqaman.", time: "12:14" }
    ]
  },
  {
    id: "family",
    name: "Oila",
    avatar: "❤️",
    color: "#d66b87",
    online: true,
    group: true,
    unread: 1,
    pinned: true,
    archived: false,
    messages: [
      { id: 1, from: "them", sender: "Ona", text: "Uyga qachon kelasan?", time: "13:20" },
      { id: 2, from: "me", text: "Tez orada boraman ❤️", time: "13:22" }
    ]
  },
  {
    id: "sport",
    name: "Sport yangiliklari",
    avatar: "⚽",
    color: "#53a56d",
    online: true,
    group: true,
    unread: 3,
    pinned: false,
    archived: false,
    messages: [
      { id: 1, from: "them", text: "Bugungi sport yangiliklari bilan tanishing!", time: "14:00" },
      { id: 2, from: "them", text: "Yangi musobaqa boshlanmoqda.", time: "14:05" }
    ]
  },
  {
    id: "design",
    name: "Dizayn jamoasi",
    avatar: "🎨",
    color: "#d58a4c",
    online: false,
    group: true,
    unread: 0,
    pinned: false,
    archived: false,
    messages: [
      { id: 1, from: "them", sender: "Madina", text: "Yangi maket tayyor. Fikrlaringizni kutaman.", time: "15:30" }
    ]
  },
  {
    id: "work",
    name: "Ish guruhi",
    avatar: "🏢",
    color: "#6685a8",
    online: true,
    group: true,
    unread: 0,
    pinned: false,
    archived: false,
    messages: [
      { id: 1, from: "them", text: "Ertaga soat 10:00 da yig‘ilish.", time: "16:10" },
      { id: 2, from: "me", text: "Tushunarli, qatnashaman.", time: "16:12" }
    ]
  },
  {
    id: "travel",
    name: "Sayohat",
    avatar: "✈️",
    color: "#4d9cbb",
    online: false,
    group: true,
    unread: 0,
    pinned: false,
    archived: false,
    messages: [
      { id: 1, from: "them", text: "Keyingi sayohat uchun qayerni tanlaymiz? 🌍", time: "17:05" }
    ]
  },
  {
    id: "support",
    name: "Telegram Support",
    avatar: "✈",
    color: "#168acd",
    online: true,
    group: false,
    unread: 0,
    pinned: false,
    archived: false,
    messages: [
      { id: 1, from: "them", text: "Telegram Clone demo sahifasiga xush kelibsiz!", time: "08:00" },
      { id: 2, from: "them", text: "Bu mustaqil demo ilova. Haqiqiy Telegram xizmatiga ulanmagan.", time: "08:01" }
    ]
  }
];

const emojiList = [
  "😀", "😃", "😄", "😁", "😆", "😅", "😂",
  "🤣", "😊", "😇", "🙂", "😉", "😍", "🥰",
  "😘", "😋", "😎", "🤩", "🥳", "😏", "😢",
  "😭", "😡", "🤔", "🤗", "🤝", "👍", "👎",
  "👏", "🙏", "💪", "❤️", "💙", "💚", "💛",
  "🔥", "✨", "🎉", "🎁", "🌹", "☀️", "🌙"
];

const stickerCategories = {
  "Kulayotgan yuzlar": ["😀", "😃", "😄", "😁", "😆", "😂", "🤣", "😹"],
  "Xursandchilik": ["🥳", "🤩", "😍", "🥰", "😊", "😇", "🎉", "✨"],
  "Hayrat": ["😮", "😲", "🤯", "😱", "🙀", "🫢", "🤔"],
  "G‘amgin yuzlar": ["😢", "😭", "🥺", "😞", "😔", "😿"],
  "Yuraklar": ["❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "💕"],
  "Hayvonlar": ["🐱", "🐶", "🐼", "🦊", "🐸", "🐻", "🐵", "🦁"],
  "Qo‘l harakatlari": ["👍", "👎", "👏", "🙏", "🤝", "✌️", "👌", "💪"],
  "Salomlashish": ["👋", "🙋", "🤗", "🫡", "✋", "🤚"],
  "Sevgi": ["😍", "🥰", "😘", "💋", "💞", "💘", "🌹"],
  "Kulgi": ["😂", "🤣", "😹", "😆", "😜", "🤪", "😝"]
};

const keyboardRows = [
  "1234567890".split(""),
  "qwertyuiop".split(""),
  "asdfghjkl".split(""),
  "zxcvbnm".split(""),
  ["@", "#", ".", ",", "?", "!", "⌫"],
  ["Space", "Enter"]
];

let state = loadState();
let activeChatId = null;
let verificationCode = "";
let pendingPhone = "";
let replyTarget = null;
let activeStickerCategory = "Kulayotgan yuzlar";
let toastTimer = null;
let pendingImage = null;

/* =========================================
   STORAGE
   ========================================= */

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.chats)) return parsed;
    }
  } catch (error) {
    console.warn("Saqlangan ma'lumotlarni o'qib bo'lmadi:", error);
  }

  return {
    profile: null,
    phone: "",
    theme: "light",
    chats: structuredCloneSafe(defaultChats)
  };
}

function structuredCloneSafe(value) {
  return JSON.parse(JSON.stringify(value));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    showToast("Xotira to‘ldi. Katta rasmni kichraytirib ko‘ring.");
    console.warn("Saqlashda xatolik:", error);
  }
}

/* =========================================
   GENERAL HELPERS
   ========================================= */

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function currentTime() {
  return new Date().toLocaleTimeString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getChat(chatId = activeChatId) {
  return state.chats.find(chat => chat.id === chatId);
}

function getLastMessage(chat) {
  if (!chat.messages || !chat.messages.length) return "Hozircha xabar yo‘q";
  const last = chat.messages[chat.messages.length - 1];
  if (last.type === "sticker") return "Stiker";
  if (last.type === "image") return "📷 Rasm";
  if (last.type === "file") return "📎 Fayl";
  return last.text || "Xabar";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function showScreen(screen) {
  $("#phoneForm").classList.toggle("hidden", screen !== "phone");
  $("#codeForm").classList.toggle("hidden", screen !== "code");
  $("#profileForm").classList.toggle("hidden", screen !== "profile");

  const titles = {
    phone: ["Telegram Clone", "Xabar almashish uchun telefon raqamingizni kiriting."],
    code: ["Tasdiqlash", "Demo tasdiqlash kodini kiriting."],
    profile: ["Profil yaratish", "Profil ma'lumotlaringizni kiriting."]
  };

  $("#authTitle").textContent = titles[screen][0];
  $("#authDescription").textContent = titles[screen][1];
}

function showAuth() {
  $("#authScreen").classList.remove("hidden");
  $("#app").classList.add("hidden");
}

function showApp() {
  $("#authScreen").classList.add("hidden");
  $("#app").classList.remove("hidden");
  document.body.classList.toggle("dark", state.theme === "dark");
  renderChatList();
}

/* =========================================
   AUTHENTICATION — DEMO ONLY
   ========================================= */

$("#phoneForm").addEventListener("submit", event => {
  event.preventDefault();

  const code = $("#countryCode").value;
  const number = $("#phoneNumber").value.replace(/\D/g, "");

  if (number.length < 7 || number.length > 12) {
    showToast("Telefon raqamini to‘g‘ri kiriting.");
    return;
  }

  pendingPhone = code + number;
  createDemoCode();
  showScreen("code");
});

function createDemoCode() {
  verificationCode = String(Math.floor(10000 + Math.random() * 90000));
  $("#demoCode").textContent = verificationCode;
  $("#verificationCode").value = "";
  $("#codeError").textContent = "";
}

$("#resendCode").addEventListener("click", createDemoCode);

$("#backToPhone").addEventListener("click", () => {
  showScreen("phone");
});

$("#codeForm").addEventListener("submit", event => {
  event.preventDefault();

  const entered = $("#verificationCode").value.trim();

  if (entered !== verificationCode) {
    $("#codeError").textContent = "Kod noto‘g‘ri. Demo kodni tekshiring.";
    return;
  }

  $("#codeError").textContent = "";

  if (state.profile) {
    state.phone = pendingPhone;
    saveState();
    showApp();
  } else {
    showScreen("profile");
  }
});

let profileImageData = "";

$("#profileImage").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showToast("Faqat rasm faylini tanlang.");
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    showToast("Profil rasmi 2 MB dan kichik bo‘lishi kerak.");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    profileImageData = reader.result;
    $("#profilePreview").src = profileImageData;
  };
  reader.readAsDataURL(file);
});

$("#profileForm").addEventListener("submit", event => {
  event.preventDefault();

  const firstName = $("#firstName").value.trim();
  if (!firstName) {
    showToast("Ismingizni kiriting.");
    return;
  }

  state.profile = {
    firstName,
    lastName: $("#lastName").value.trim(),
    username: $("#username").value.trim().replace(/^@/, ""),
    bio: $("#bio").value.trim(),
    image: profileImageData
  };

  state.phone = pendingPhone;
  saveState();
  showToast("Profil muvaffaqiyatli yaratildi!");
  showApp();
});

/* =========================================
   CHAT LIST
   ========================================= */

function renderChatList() {
  const list = $("#chatList");
  const query = $("#searchInput").value.trim().toLowerCase();

  let chats = state.chats.filter(chat => !chat.archived);

  chats = chats.filter(chat => {
    return chat.name.toLowerCase().includes(query) ||
      getLastMessage(chat).toLowerCase().includes(query);
  });

  chats.sort((a, b) => {
    if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned);
    return 0;
  });

  list.innerHTML = "";

  if (!chats.length) {
    const empty = document.createElement("div");
    empty.className = "empty-list";
    empty.textContent = "Chat topilmadi.";
    list.appendChild(empty);
    return;
  }

  chats.forEach(chat => {
    const item = document.createElement("div");
    item.className = "chat-item" + (chat.id === activeChatId ? " active" : "");

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.style.background = chat.color || "#168acd";

    if (chat.image) {
      const image = document.createElement("img");
      image.src = chat.image;
      image.alt = "";
      avatar.appendChild(image);
    } else {
      avatar.textContent = chat.avatar || chat.name.charAt(0).toUpperCase();
    }

    const info = document.createElement("div");
    info.className = "chat-info";

    const top = document.createElement("div");
    top.className = "chat-info-top";

    const name = document.createElement("strong");
    name.textContent = chat.name;

    const time = document.createElement("time");
    const last = chat.messages[chat.messages.length - 1];
    time.textContent = last ? last.time : "";

    top.append(name, time);

    const bottom = document.createElement("div");
    bottom.className = "chat-info-bottom";

    const preview = document.createElement("p");
    preview.textContent = getLastMessage(chat);

    bottom.appendChild(preview);

    if (chat.pinned) {
      const pin = document.createElement("span");
      pin.className = "pin-mark";
      pin.textContent = "📌";
      bottom.appendChild(pin);
    }

    if (chat.unread > 0) {
      const unread = document.createElement("span");
      unread.className = "unread";
      unread.textContent = chat.unread > 99 ? "99+" : chat.unread;
      bottom.appendChild(unread);
    }

    info.append(top, bottom);
    item.append(avatar, info);

    item.addEventListener("click", () => openChat(chat.id));
    list.appendChild(item);
  });
}

$("#searchInput").addEventListener("input", renderChatList);

function openChat(chatId) {
  const chat = getChat(chatId);
  if (!chat) return;

  activeChatId = chatId;
  chat.unread = 0;
  replyTarget = null;

  $("#replyPreview").classList.add("hidden");
  $("#emptyState").classList.add("hidden");
  $("#conversation").classList.remove("hidden");
  $("#app").classList.add("mobile-chat-open");

  $("#activeChatName").textContent = chat.name;
  $("#activeChatStatus").textContent = chat.online ? "online" : "oxirgi marta yaqinda";
  $("#activeAvatar").textContent = chat.avatar || chat.name.charAt(0).toUpperCase();
  $("#activeAvatar").style.background = chat.color || "#168acd";

  if (chat.image) {
    $("#activeAvatar").innerHTML = "";
    const image = document.createElement("img");
    image.src = chat.image;
    image.alt = "";
    $("#activeAvatar").appendChild(image);
  }

  renderMessages();
  renderChatList();
  saveState();
}

$("#backButton").addEventListener("click", () => {
  $("#app").classList.remove("mobile-chat-open");
});

/* =========================================
   MESSAGES
   ========================================= */

function renderMessages(filter = "") {
  const chat = getChat();
  if (!chat) return;

  const container = $("#messages");
  container.innerHTML = "";

  const date = document.createElement("div");
  date.className = "date-divider";
  date.textContent = "Bugun";
  container.appendChild(date);

  const search = filter.toLowerCase();

  chat.messages.forEach(message => {
    const searchableText = [
      message.text || "",
      message.sender || "",
      message.sticker || ""
    ].join(" ").toLowerCase();

    if (search && !searchableText.includes(search)) return;

    const row = document.createElement("div");
    row.className = "message-row " + (message.from === "me" ? "sent" : "received");

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";

    if (message.replyText) {
      const reply = document.createElement("div");
      reply.className = "message-reply";
      reply.textContent = "↪ " + message.replyText;
      bubble.appendChild(reply);
    }

    if (message.sender && message.from !== "me") {
      const sender = document.createElement("strong");
      sender.style.cssText = "display:block;color:#168acd;font-size:10px;margin-bottom:5px";
      sender.textContent = message.sender;
      bubble.appendChild(sender);
    }

    if (message.type === "sticker") {
      const sticker = document.createElement("div");
      sticker.className = "message-sticker";
      sticker.textContent = message.sticker;
      bubble.appendChild(sticker);
    } else if (message.type === "image") {
      const image = document.createElement("img");
      image.className = "message-image";
      image.src = message.data;
      image.alt = "Yuborilgan rasm";
      bubble.appendChild(image);
      if (message.text) {
        const caption = document.createElement("p");
        caption.textContent = message.text;
        bubble.appendChild(caption);
      }
    } else if (message.type === "file") {
      const file = document.createElement("p");
      file.textContent = "📎 " + (message.fileName || "Biriktirilgan fayl");
      bubble.appendChild(file);
    } else {
      const text = document.createElement("p");
      text.textContent = message.text || "";
      bubble.appendChild(text);
    }

    const meta = document.createElement("div");
    meta.className = "message-meta";

    const time = document.createElement("time");
    time.textContent = message.time || "";

    meta.appendChild(time);

    if (message.from === "me") {
      const ticks = document.createElement("span");
      ticks.className = "ticks";
      ticks.textContent = "✓✓";
      meta.appendChild(ticks);
    }

    bubble.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "message-actions";

    const replyBtn = document.createElement("button");
    replyBtn.textContent = "↩";
    replyBtn.title = "Javob berish";
    replyBtn.addEventListener("click", () => setReply(message));

    const copyBtn = document.createElement("button");
    copyBtn.textContent = "▢";
    copyBtn.title = "Nusxalash";
    copyBtn.addEventListener("click", () => copyMessage(message));

    actions.append(replyBtn, copyBtn);

    if (message.from === "me") {
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "×";
      deleteBtn.title = "O‘chirish";
      deleteBtn.addEventListener("click", () => deleteMessage(message.id));
      actions.appendChild(deleteBtn);
    }

    row.append(bubble, actions);
    container.appendChild(row);
  });

  container.scrollTop = container.scrollHeight;
}

function sendMessage(text, extra = {}) {
  const chat = getChat();
  if (!chat) {
    showToast("Avval chat tanlang.");
    return;
  }

  const cleanText = String(text || "").trim();
  if (!cleanText && !extra.type) return;

  const message = {
    id: makeId(),
    from: "me",
    text: cleanText,
    time: currentTime(),
    ...extra
  };

  if (replyTarget) {
    message.replyText = replyTarget.text || replyTarget.sticker || "Media";
  }

  chat.messages.push(message);
  chat.unread = 0;

  $("#messageInput").value = "";
  $("#messageInput").style.height = "auto";

  cancelReply();
  closePickers();
  saveState();
  renderMessages();
  renderChatList();
}

function deleteMessage(messageId) {
  const chat = getChat();
  if (!chat) return;

  chat.messages = chat.messages.filter(message => message.id !== messageId);
  saveState();
  renderMessages();
  renderChatList();
  showToast("Xabar o‘chirildi.");
}

async function copyMessage(message) {
  const text = message.text || message.sticker || message.fileName || "Media xabar";

  try {
    await navigator.clipboard.writeText(text);
    showToast("Xabar nusxalandi.");
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast("Xabar nusxalandi.");
  }
}

function setReply(message) {
  replyTarget = message;
  $("#replyText").textContent = message.text || message.sticker || "Media xabar";
  $("#replyPreview").classList.remove("hidden");
  $("#messageInput").focus();
}

function cancelReply() {
  replyTarget = null;
  $("#replyPreview").classList.add("hidden");
}

$("#cancelReply").addEventListener("click", cancelReply);

$("#sendButton").addEventListener("click", () => {
  sendMessage($("#messageInput").value);
});

$("#messageInput").addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage($("#messageInput").value);
  }
});

$("#messageInput").addEventListener("input", event => {
  event.target.style.height = "auto";
  event.target.style.height = Math.min(event.target.scrollHeight, 130) + "px";
});

/* =========================================
   EMOJI PANEL
   ========================================= */

function renderEmojiPanel() {
  const panel = $("#emojiPanel");
  panel.innerHTML = '<div class="picker-title">Emojilar</div>';

  const grid = document.createElement("div");
  grid.className = "emoji-grid";

  emojiList.forEach(emoji => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = emoji;
    button.addEventListener("click", () => insertAtCursor(emoji));
    grid.appendChild(button);
  });

  panel.appendChild(grid);
}

function insertAtCursor(value) {
  const input = $("#messageInput");
  const start = input.selectionStart;
  const end = input.selectionEnd;
  const current = input.value;

  input.value = current.slice(0, start) + value + current.slice(end);
  input.focus();

  const position = start + value.length;
  input.setSelectionRange(position, position);
  input.dispatchEvent(new Event("input"));
}

$("#emojiButton").addEventListener("click", () => {
  $("#emojiPanel").classList.toggle("hidden");
  $("#stickerPanel").classList.add("hidden");
  $("#keyboardPanel").classList.add("hidden");
});

renderEmojiPanel();

/* =========================================
   STICKERS
   ========================================= */

function renderStickerPanel() {
  const panel = $("#stickerPanel");
  panel.innerHTML = "";

  const categories = document.createElement("div");
  categories.className = "sticker-categories";

  Object.keys(stickerCategories).forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.classList.toggle("active", category === activeStickerCategory);

    button.addEventListener("click", () => {
      activeStickerCategory = category;
      renderStickerPanel();
    });

    categories.appendChild(button);
  });

  const title = document.createElement("div");
  title.className = "picker-title";
  title.textContent = activeStickerCategory;

  const grid = document.createElement("div");
  grid.className = "sticker-grid";

  stickerCategories[activeStickerCategory].forEach(sticker => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = sticker;
    button.addEventListener("click", () => {
      sendMessage("", { type: "sticker", sticker });
    });
    grid.appendChild(button);
  });

  panel.append(categories, title, grid);
}

$("#stickerButton").addEventListener("click", () => {
  $("#stickerPanel").classList.toggle("hidden");
  $("#emojiPanel").classList.add("hidden");
  $("#keyboardPanel").classList.add("hidden");
  renderStickerPanel();
});

/* =========================================
   VIRTUAL KEYBOARD
   ========================================= */

function renderKeyboard() {
  const panel = $("#keyboardPanel");
  panel.innerHTML = "";

  keyboardRows.forEach(rowKeys => {
    const row = document.createElement("div");
    row.className = "keyboard-row";

    rowKeys.forEach(key => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = key === "Space" ? "Bo‘sh joy" : key;
      button.addEventListener("click", () => handleVirtualKey(key));
      row.appendChild(button);
    });

    panel.appendChild(row);
  });
}

function handleVirtualKey(key) {
  const input = $("#messageInput");
  const start = input.selectionStart;
  const end = input.selectionEnd;
  const value = input.value;

  if (key === "Enter") {
    sendMessage(input.value);
    return;
  }

  if (key === "Space") {
    insertAtCursor(" ");
    return;
  }

  if (key === "⌫") {
    if (start === end && start > 0) {
      input.value = value.slice(0, start - 1) + value.slice(end);
      input.setSelectionRange(start - 1, start - 1);
    } else {
      input.value = value.slice(0, start) + value.slice(end);
      input.setSelectionRange(start, start);
    }
    input.dispatchEvent(new Event("input"));
    input.focus();
    return;
  }

  insertAtCursor(key);
}

$("#keyboardButton").addEventListener("click", () => {
  $("#keyboardPanel").classList.toggle("hidden");
  $("#emojiPanel").classList.add("hidden");
  $("#stickerPanel").classList.add("hidden");
});

renderKeyboard();

function closePickers() {
  $("#emojiPanel").classList.add("hidden");
  $("#stickerPanel").classList.add("hidden");
  $("#keyboardPanel").classList.add("hidden");
}

/* =========================================
   FILE AND IMAGE ATTACHMENTS
   ========================================= */

$("#attachButton").addEventListener("click", () => {
  $("#fileInput").click();
});

$("#fileInput").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;

  if (file.size > 2 * 1024 * 1024) {
    showToast("Demo uchun fayl hajmi 2 MB dan oshmasin.");
    event.target.value = "";
    return;
  }

  if (file.type.startsWith("image/")) {
    const reader = new FileReader();

    reader.onload = () => {
      sendMessage("", {
        type: "image",
        data: reader.result,
        fileName: file.name
      });
    };

    reader.readAsDataURL(file);
  } else {
    sendMessage("", {
      type: "file",
      fileName: file.name
    });
    showToast("Fayl nomi demo xabar sifatida yuborildi.");
  }

  event.target.value = "";
});

/* =========================================
   CHAT SEARCH
   ========================================= */

$("#chatSearchButton").addEventListener("click", () => {
  $("#chatTools").classList.toggle("hidden");
  $("#messageSearchInput").value = "";
  renderMessages();
  if (!$("#chatTools").classList.contains("hidden")) {
    $("#messageSearchInput").focus();
  }
});

$("#closeChatSearch").addEventListener("click", () => {
  $("#chatTools").classList.add("hidden");
  $("#messageSearchInput").value = "";
  renderMessages();
});

$("#messageSearchInput").addEventListener("input", event => {
  renderMessages(event.target.value);
});

/* =========================================
   CHAT MENU: PIN / ARCHIVE / CLEAR / DELETE
   ========================================= */

$("#chatMenuButton").addEventListener("click", () => {
  $("#chatMenu").classList.toggle("hidden");
});

$("#pinChatButton").addEventListener("click", () => {
  const chat = getChat();
  if (!chat) return;

  chat.pinned = !chat.pinned;
  $("#pinChatButton").textContent = chat.pinned
    ? "📌 Pindan olib tashlash"
    : "📌 Chatni pin qilish";

  saveState();
  renderChatList();
  $("#chatMenu").classList.add("hidden");
  showToast(chat.pinned ? "Chat pin qilindi." : "Chat pindan olindi.");
});

$("#archiveChatButton").addEventListener("click", () => {
  const chat = getChat();
  if (!chat) return;

  chat.archived = true;
  activeChatId = null;
  $("#conversation").classList.add("hidden");
  $("#emptyState").classList.remove("hidden");
  $("#app").classList.remove("mobile-chat-open");
  $("#chatMenu").classList.add("hidden");

  saveState();
  renderChatList();
  showToast("Chat arxivlandi.");
});

$("#clearChatButton").addEventListener("click", () => {
  const chat = getChat();
  if (!chat) return;

  if (!confirm("Ushbu chatdagi barcha xabarlar o‘chirilsinmi?")) return;

  chat.messages = [];
  saveState();
  renderMessages();
  renderChatList();
  $("#chatMenu").classList.add("hidden");
  showToast("Chat tozalandi.");
});

$("#deleteChatButton").addEventListener("click", () => {
  if (!activeChatId) return;
  if (!confirm("Ushbu chat butunlay o‘chirilsinmi?")) return;

  state.chats = state.chats.filter(chat => chat.id !== activeChatId);
  activeChatId = null;

  $("#conversation").classList.add("hidden");
  $("#emptyState").classList.remove("hidden");
  $("#app").classList.remove("mobile-chat-open");
  $("#chatMenu").classList.add("hidden");

  saveState();
  renderChatList();
  showToast("Chat o‘chirildi.");
});

/* =========================================
   MODAL SYSTEM
   ========================================= */

function openModal(title, contentBuilder) {
  $("#modalTitle").textContent = title;
  const content = $("#modalContent");
  content.innerHTML = "";
  contentBuilder(content);
  $("#modal").classList.remove("hidden");
}

function closeModal() {
  $("#modal").classList.add("hidden");
}

$("#closeModal").addEventListener("click", closeModal);

$("#modal").addEventListener("click", event => {
  if (event.target === $("#modal")) closeModal();
});

function createChat(name, isGroup = false) {
  const cleanName = name.trim();
  if (!cleanName) {
    showToast("Chat nomini kiriting.");
    return;
  }

  const exists = state.chats.some(chat =>
    chat.name.toLowerCase() === cleanName.toLowerCase()
  );

  if (exists) {
    showToast("Bu nomdagi chat allaqachon mavjud.");
    return;
  }

  const colors = ["#3296d3", "#8d73cb", "#d66b87", "#53a56d", "#d58a4c"];

  const chat = {
    id: makeId(),
    name: cleanName,
    avatar: isGroup ? "👥" : cleanName.charAt(0).toUpperCase(),
    color: colors[Math.floor(Math.random() * colors.length)],
    online: true,
    group: isGroup,
    unread: 0,
    pinned: false,
    archived: false,
    messages: []
  };

  state.chats.unshift(chat);
  saveState();
  renderChatList();
  openChat(chat.id);
  closeModal();
  showToast(isGroup ? "Guruh yaratildi." : "Yangi chat yaratildi.");
}

function openNewChatModal(isGroup = false) {
  openModal(isGroup ? "Yangi guruh yaratish" : "Yangi chat yaratish", content => {
    const form = document.createElement("form");
    form.className = "modal-form";

    const nameInput = document.createElement("input");
    nameInput.placeholder = isGroup ? "Guruh nomi" : "Kontakt yoki chat nomi";
    nameInput.required = true;
    nameInput.maxLength = 40;

    const info = document.createElement("p");
    info.style.cssText = "font-size:11px;color:var(--muted);line-height:1.5";
    info.textContent = isGroup
      ? "Bu demo guruh mahalliy chatlar ro‘yxatiga qo‘shiladi."
      : "Bu demo kontakt bilan yangi mahalliy chat yaratiladi.";

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.textContent = isGroup ? "Guruh yaratish" : "Chat yaratish";

    form.append(nameInput, info, submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      createChat(nameInput.value, isGroup);
    });

    content.appendChild(form);
    nameInput.focus();
  });
}

$("#newChatButton").addEventListener("click", () => openNewChatModal(false));
$("#newGroupButton").addEventListener("click", () => {
  $("#sideMenu").classList.add("hidden");
  openNewChatModal(true);
});

/* =========================================
   PROFILE EDITING
   ========================================= */

function openProfileModal() {
  if (!state.profile) return;

  openModal("Profilni tahrirlash", content => {
    const form = document.createElement("form");
    form.className = "modal-form";

    const name = document.createElement("input");
    name.placeholder = "Ism";
    name.value = state.profile.firstName || "";
    name.required = true;

    const lastName = document.createElement("input");
    lastName.placeholder = "Familiya";
    lastName.value = state.profile.lastName || "";

    const username = document.createElement("input");
    username.placeholder = "Username";
    username.value = state.profile.username || "";

    const bio = document.createElement("textarea");
    bio.placeholder = "Bio";
    bio.value = state.profile.bio || "";

    const imageInput = document.createElement("input");
    imageInput.type = "file";
    imageInput.accept = "image/*";

    const save = document.createElement("button");
    save.type = "submit";
    save.textContent = "Saqlash";

    let newImage = state.profile.image || "";

    imageInput.addEventListener("change", () => {
      const file = imageInput.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
        showToast("2 MB dan kichik rasm tanlang.");
        imageInput.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = () => newImage = reader.result;
      reader.readAsDataURL(file);
    });

    form.append(name, lastName, username, bio, imageInput, save);

    form.addEventListener("submit", event => {
      event.preventDefault();

      state.profile = {
        firstName: name.value.trim(),
        lastName: lastName.value.trim(),
        username: username.value.trim().replace(/^@/, ""),
        bio: bio.value.trim(),
        image: newImage
      };

      saveState();
      closeModal();
      showToast("Profil yangilandi.");
    });

    content.appendChild(form);
  });
}

$("#myProfileButton").addEventListener("click", () => {
  $("#sideMenu").classList.add("hidden");
  openProfileModal();
});

/* =========================================
   CONTACTS
   ========================================= */

$("#contactsButton").addEventListener("click", () => {
  $("#sideMenu").classList.add("hidden");

  openModal("Kontaktlar", content => {
    if (!state.chats.length) {
      content.textContent = "Kontaktlar mavjud emas.";
      return;
    }

    state.chats.forEach(chat => {
      const item = document.createElement("div");
      item.className = "modal-list-item";

      const name = document.createElement("span");
      name.textContent = chat.name;

      const open = document.createElement("button");
      open.textContent = "Ochish";
      open.className = "small-action";
      open.addEventListener("click", () => {
        closeModal();
        openChat(chat.id);
      });

      item.append(name, open);
      content.appendChild(item);
    });
  });
});

/* =========================================
   NOTIFICATIONS
   ========================================= */

$("#notificationsButton").addEventListener("click", () => {
  $("#sideMenu").classList.add("hidden");

  openModal("Bildirishnomalar", content => {
    const text = document.createElement("p");
    text.style.cssText = "font-size:13px;color:var(--muted);line-height:1.6";
    text.textContent = "Sizda " +
      state.chats.reduce((sum, chat) => sum + (chat.unread || 0), 0) +
      " ta o‘qilmagan xabar mavjud.";

    const reset = document.createElement("button");
    reset.className = "primary-btn";
    reset.textContent = "Barcha xabarlarni o‘qilgan deb belgilash";

    reset.addEventListener("click", () => {
      state.chats.forEach(chat => chat.unread = 0);
      saveState();
      renderChatList();
      closeModal();
      showToast("Barcha chatlar o‘qilgan deb belgilandi.");
    });

    content.append(text, reset);
  });
});

/* =========================================
   THEME
   ========================================= */

function updateThemeButton() {
  $("#themeButton").textContent = state.theme === "dark"
    ? "☀️ Yorug‘ rejim"
    : "🌙 Tungi rejim";
}

$("#themeButton").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.body.classList.toggle("dark", state.theme === "dark");
  updateThemeButton();
  saveState();
  $("#sideMenu").classList.add("hidden");
});

/* =========================================
   SIDE MENU
   ========================================= */

$("#menuButton").addEventListener("click", () => {
  $("#sideMenu").classList.toggle("hidden");
});

$("#allChatsButton").addEventListener("click", () => {
  state.chats.forEach(chat => chat.archived = false);
  saveState();
  renderChatList();
  showToast("Barcha chatlar ko‘rsatildi.");
});

/* =========================================
   LOGOUT
   ========================================= */

$("#logoutButton").addEventListener("click", () => {
  $("#sideMenu").classList.add("hidden");

  if (!confirm("Demo profildan chiqmoqchimisiz?")) return;

  activeChatId = null;
  pendingPhone = "";
  $("#phoneNumber").value = "";
  $("#verificationCode").value = "";
  showScreen("phone");
  showAuth();
});

/* =========================================
   CLICK OUTSIDE: CLOSE FLOATING PANELS
   ========================================= */

document.addEventListener("click", event => {
  const sideMenu = $("#sideMenu");
  const menuButton = $("#menuButton");
  const chatMenu = $("#chatMenu");
  const chatMenuButton = $("#chatMenuButton");

  if (!sideMenu.contains(event.target) && !menuButton.contains(event.target)) {
    sideMenu.classList.add("hidden");
  }

  if (!chatMenu.contains(event.target) && !chatMenuButton.contains(event.target)) {
    chatMenu.classList.add("hidden");
  }
});

/* =========================================
   INITIALIZATION
   ========================================= */

function initialize() {
  if (!Array.isArray(state.chats)) {
    state.chats = structuredCloneSafe(defaultChats);
  }

  if (!state.theme) state.theme = "light";

  document.body.classList.toggle("dark", state.theme === "dark");
  updateThemeButton();

  if (state.profile) {
    showApp();
  } else {
    showAuth();
    showScreen("phone");
  }

  renderChatList();
}

initialize();