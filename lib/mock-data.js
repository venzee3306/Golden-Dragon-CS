import { subDays, subHours, subMinutes } from "date-fns";

const now = new Date();

export function delay(minMs = 200, maxMs = 600) {
  const ms = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const playersSeed = [
  { id: "PLR-1001", name: "Marcus Webb", email: "marcus.w@email.com", vip: true, country: "UK", balance: 4250.5, kyc: "verified", joined: subDays(now, 420) },
  { id: "PLR-1002", name: "Elena Vasquez", email: "elena.v@email.com", vip: false, country: "ES", balance: 890.0, kyc: "pending", joined: subDays(now, 45) },
  { id: "PLR-1003", name: "James Okafor", email: "j.okafor@email.com", vip: true, country: "NG", balance: 12800.0, kyc: "verified", joined: subDays(now, 800) },
  { id: "PLR-1004", name: "Sophie Laurent", email: "s.laurent@email.com", vip: false, country: "FR", balance: 320.75, kyc: "verified", joined: subDays(now, 120) },
  { id: "PLR-1005", name: "David Kim", email: "d.kim@email.com", vip: true, country: "KR", balance: 15600.0, kyc: "verified", joined: subDays(now, 600) },
  { id: "PLR-1006", name: "Anna Kowalski", email: "a.kowalski@email.com", vip: false, country: "PL", balance: 0, kyc: "rejected", joined: subDays(now, 30) },
  { id: "PLR-1007", name: "Ryan Mitchell", email: "r.mitchell@email.com", vip: false, country: "CA", balance: 2100.0, kyc: "verified", joined: subDays(now, 200) },
  { id: "PLR-1008", name: "Yuki Tanaka", email: "y.tanaka@email.com", vip: true, country: "JP", balance: 8900.0, kyc: "verified", joined: subDays(now, 350) },
  { id: "PLR-1009", name: "Carlos Mendez", email: "c.mendez@email.com", vip: false, country: "MX", balance: 450.0, kyc: "pending", joined: subDays(now, 15) },
  { id: "PLR-1010", name: "Emma Wilson", email: "e.wilson@email.com", vip: false, country: "AU", balance: 1750.25, kyc: "verified", joined: subDays(now, 90) },
  { id: "PLR-1011", name: "Liam O'Brien", email: "l.obrien@email.com", vip: true, country: "IE", balance: 6200.0, kyc: "verified", joined: subDays(now, 500) },
  { id: "PLR-1012", name: "Priya Sharma", email: "p.sharma@email.com", vip: false, country: "IN", balance: 680.0, kyc: "verified", joined: subDays(now, 60) },
  { id: "PLR-1013", name: "Thomas Berg", email: "t.berg@email.com", vip: false, country: "DE", balance: 920.5, kyc: "verified", joined: subDays(now, 180) },
  { id: "PLR-1014", name: "Isabella Rossi", email: "i.rossi@email.com", vip: true, country: "IT", balance: 22400.0, kyc: "verified", joined: subDays(now, 900) },
  { id: "PLR-1015", name: "Noah Peters", email: "n.peters@email.com", vip: false, country: "US", balance: 150.0, kyc: "pending", joined: subDays(now, 7) },
];

const ticketSubjects = [
  { subject: "Withdrawal pending over 72 hours", category: "withdrawal", priority: "high" },
  { subject: "Welcome bonus not credited after deposit", category: "bonus", priority: "medium" },
  { subject: "Dragon Fortune slot froze mid-spin", category: "game", priority: "medium" },
  { subject: "KYC documents rejected - need review", category: "kyc", priority: "high" },
  { subject: "Self-exclusion request - urgent", category: "rg", priority: "urgent" },
  { subject: "Deposit via crypto not showing", category: "deposit", priority: "high" },
  { subject: "Live blackjack dealer disconnect", category: "game", priority: "low" },
  { subject: "Free spins expired incorrectly", category: "bonus", priority: "medium" },
  { subject: "Withdrawal limit increase request", category: "withdrawal", priority: "low" },
  { subject: "Passport upload failing", category: "kyc", priority: "medium" },
  { subject: "Roulette result dispute", category: "game", priority: "urgent" },
  { subject: "Deposit bonus wagering unclear", category: "bonus", priority: "low" },
  { subject: "Account locked after RG check", category: "rg", priority: "high" },
  { subject: "Bank transfer deposit missing", category: "deposit", priority: "urgent" },
  { subject: "VIP cashback not applied", category: "bonus", priority: "medium" },
  { subject: "Withdrawal to wrong wallet address", category: "withdrawal", priority: "urgent" },
  { subject: "Mega Dragon jackpot payout delay", category: "game", priority: "high" },
  { subject: "Proof of address outdated", category: "kyc", priority: "low" },
  { subject: "Cooling-off period question", category: "rg", priority: "low" },
  { subject: "Card deposit declined repeatedly", category: "deposit", priority: "medium" },
  { subject: "Reload bonus code invalid", category: "bonus", priority: "low" },
  { subject: "Withdrawal cancelled without reason", category: "withdrawal", priority: "high" },
  { subject: "Baccarat side bet error", category: "game", priority: "medium" },
  { subject: "ID verification timeout", category: "kyc", priority: "medium" },
  { subject: "Deposit limit increase - RG review", category: "rg", priority: "medium" },
  { subject: "E-wallet deposit stuck processing", category: "deposit", priority: "high" },
];

const statuses = ["open", "pending", "resolved", "escalated", "open", "open", "pending"];

function buildMessages(playerName, subject, createdAt) {
  return [
    { id: "m1", sender: "player", text: `Hi, I need help with: ${subject}`, at: createdAt },
    { id: "m2", sender: "agent", text: `Hello ${playerName.split(" ")[0]}, thank you for contacting Golden Dragon support. I'm reviewing your case now.`, at: subMinutes(createdAt, -15) },
    { id: "m3", sender: "player", text: "Please hurry, this is affecting my gameplay.", at: subMinutes(createdAt, -10) },
  ];
}

export const tickets = ticketSubjects.map((t, i) => {
  const player = playersSeed[i % playersSeed.length];
  const createdAt = subHours(subDays(now, i % 14), i % 12);
  const status = statuses[i % statuses.length];
  return {
    id: `TKT-${10001 + i}`,
    playerId: player.id,
    playerName: player.name,
    playerEmail: player.email,
    subject: t.subject,
    category: t.category,
    priority: t.priority,
    status,
    assignedTo: "Sarah Chen",
    createdAt: createdAt.toISOString(),
    updatedAt: subMinutes(createdAt, -30).toISOString(),
    messages: buildMessages(player.name, t.subject, createdAt),
  };
});

export const players = playersSeed.map((p) => ({
  ...p,
  joined: p.joined.toISOString(),
  status: p.kyc === "verified" ? "active" : p.kyc === "pending" ? "pending" : "restricted",
  transactions: [
    { id: "TXN-1", type: "deposit", amount: 500, method: "Visa", date: subDays(now, 3).toISOString(), status: "completed" },
    { id: "TXN-2", type: "withdrawal", amount: 200, method: "Bank", date: subDays(now, 5).toISOString(), status: p.id === "PLR-1001" ? "pending" : "completed" },
    { id: "TXN-3", type: "deposit", amount: 1000, method: "Crypto", date: subDays(now, 10).toISOString(), status: "completed" },
  ],
  bettingHistory: [
    { game: "Dragon Fortune", bet: 25, win: 150, date: subDays(now, 1).toISOString() },
    { game: "Golden Baccarat Live", bet: 100, win: 0, date: subDays(now, 2).toISOString() },
    { game: "Lucky Dragon Roulette", bet: 50, win: 200, date: subDays(now, 4).toISOString() },
  ],
  pastTickets: tickets.filter((t) => t.playerId === p.id).map((t) => ({ id: t.id, subject: t.subject, status: t.status, date: t.createdAt })),
}));

const chatMessages = [
  "Is my withdrawal approved yet?",
  "The slot game crashed again",
  "I need help with my bonus",
  "Can you verify my account?",
  "Hello, are you there?",
];

export const activeChats = Array.from({ length: 8 }, (_, i) => {
  const player = playersSeed[i];
  return {
    id: `CHAT-${2001 + i}`,
    playerId: player.id,
    playerName: player.name,
    lastMessage: chatMessages[i],
    unread: i % 3 === 0 ? 2 : i % 2,
    startedAt: subMinutes(now, 30 + i * 5).toISOString(),
    messages: [
      { id: "c1", sender: "player", text: chatMessages[i], at: subMinutes(now, 20 + i).toISOString() },
      { id: "c2", sender: "agent", text: "Welcome to Golden Dragon live support. How can I assist you today?", at: subMinutes(now, 18 + i).toISOString() },
    ],
  };
});

export const knowledgeArticles = [
  { id: "KB-1", title: "Withdrawal processing times", category: "Withdrawal", content: "Standard withdrawals: 24-48 hours. VIP: 12-24 hours. Crypto: 1-6 hours.", tags: ["withdrawal", "timing"] },
  { id: "KB-2", title: "Welcome bonus terms", category: "Bonus", content: "100% match up to $500. 35x wagering. Slots contribute 100%, table games 10%.", tags: ["bonus", "wagering"] },
  { id: "KB-3", title: "Game glitch refund policy", category: "Game", content: "Document session ID and timestamp. Refunds processed within 48h after verification.", tags: ["game", "refund"] },
  { id: "KB-4", title: "KYC document requirements", category: "KYC", content: "Valid passport or driver's license + proof of address dated within 90 days.", tags: ["kyc", "verification"] },
  { id: "KB-5", title: "Responsible gaming tools", category: "RG", content: "Deposit limits, session limits, cooling-off (24h-6 weeks), self-exclusion (6 months+).", tags: ["rg", "limits"] },
  { id: "KB-6", title: "Deposit failed troubleshooting", category: "Deposit", content: "Check card limits, 3D Secure, and supported payment methods in cashier.", tags: ["deposit", "failed"] },
  { id: "KB-7", title: "Canned: Withdrawal delay apology", category: "Canned", content: "We sincerely apologize for the delay in your withdrawal. Our finance team is prioritizing your request and you should see funds within 24 hours.", tags: ["canned", "withdrawal"] },
  { id: "KB-8", title: "Canned: Bonus credited confirmation", category: "Canned", content: "Great news! Your bonus has been manually credited to your account. Please refresh your balance and enjoy playing at Golden Dragon.", tags: ["canned", "bonus"] },
  { id: "KB-9", title: "Canned: KYC resubmit instructions", category: "Canned", content: "Please re-upload clear, color photos of your documents. Ensure all four corners are visible and text is legible.", tags: ["canned", "kyc"] },
  { id: "KB-10", title: "Live casino disconnect policy", category: "Game", content: "If disconnected, bets stand. Refunds only for confirmed server-side errors.", tags: ["live", "casino"] },
];

export const kpiChartData = Array.from({ length: 7 }, (_, i) => {
  const d = subDays(now, 6 - i);
  return {
    date: d.toISOString().split("T")[0],
    tickets: 18 + Math.floor(Math.random() * 12),
    resolved: 14 + Math.floor(Math.random() * 10),
  };
});

export const notifications = [
  { id: "n1", title: "Urgent ticket escalated", message: "TKT-10011 requires senior review", time: subMinutes(now, 5).toISOString(), read: false },
  { id: "n2", title: "New live chat", message: "Marcus Webb joined queue", time: subMinutes(now, 12).toISOString(), read: false },
  { id: "n3", title: "Withdrawal approved", message: "PLR-1003 payout processed", time: subHours(now, 1).toISOString(), read: true },
];

export async function fetchKpis() {
  await delay();
  const openTickets = tickets.filter((t) => t.status === "open" || t.status === "pending").length;
  return {
    openTickets,
    activeChats: activeChats.length,
    avgResponseTime: "4m 32s",
    resolutionRate: "87%",
  };
}

export async function fetchRecentTickets(limit = 8) {
  await delay();
  return tickets.slice(0, limit);
}

export async function fetchTickets() {
  await delay();
  return [...tickets];
}

export async function fetchTicketById(id) {
  await delay();
  return tickets.find((t) => t.id === id) ?? null;
}

export async function fetchPlayers() {
  await delay();
  return [...players];
}

export async function fetchPlayerById(id) {
  await delay();
  return players.find((p) => p.id === id) ?? null;
}

export async function fetchChats() {
  await delay();
  return [...activeChats];
}

export async function fetchChatById(id) {
  await delay();
  return activeChats.find((c) => c.id === id) ?? null;
}

export async function fetchKnowledge() {
  await delay();
  return [...knowledgeArticles];
}

export async function fetchKpiChartData() {
  await delay();
  return [...kpiChartData];
}

export async function simulateAction(actionName) {
  await delay();
  return { success: true, action: actionName };
}

export const incomingChatMessages = [
  "Thanks for waiting",
  "Any update on this?",
  "I tried refreshing",
  "Still having the issue",
  "Can you check again please?",
  "Ok understood",
];
