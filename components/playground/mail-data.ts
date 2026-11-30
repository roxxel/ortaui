export type Folder = "inbox" | "drafts" | "sent" | "archive" | "spam" | "trash";
export type LabelId = "product" | "design" | "billing" | "personal";

export const LABELS: {
  id: LabelId;
  name: string;
  dot: string;
  color: string;
}[] = [
  {
    id: "product",
    name: "Product",
    dot: "bg-blue-500",
    color: "var(--color-blue-500)",
  },
  {
    id: "design",
    name: "Design",
    dot: "bg-fuchsia-500",
    color: "var(--color-fuchsia-500)",
  },
  {
    id: "billing",
    name: "Billing",
    dot: "bg-amber-500",
    color: "var(--color-amber-500)",
  },
  {
    id: "personal",
    name: "Personal",
    dot: "bg-emerald-500",
    color: "var(--color-emerald-500)",
  },
];

export const ACCOUNTS = [
  { id: "work", name: "Alex Morgan", email: "alex@northwind.example" },
  { id: "personal", name: "Alex Morgan", email: "alex.morgan@mail.example" },
];

export type Attachment = { name: string; size: string };

export type Message = {
  id: string;
  folder: Folder;
  from: string;
  email: string;
  initials: string;
  gradient: string;
  to: string;
  subject: string;
  preview: string;
  time: string;
  date: string;
  unread: boolean;
  labels: LabelId[];
  body: string[];
  attachments?: Attachment[];
};

// Gradient pairs for the avatar marks.
export const GRADIENTS = [
  "from-indigo-400 to-fuchsia-400",
  "from-amber-300 to-rose-400",
  "from-emerald-300 to-sky-400",
  "from-violet-400 to-cyan-300",
  "from-rose-300 to-orange-400",
  "from-sky-300 to-indigo-400",
];

export const MESSAGES: Message[] = [
  {
    id: "m1",
    folder: "inbox",
    from: "Maya Chen",
    email: "maya@northwind.example",
    initials: "MC",
    gradient: GRADIENTS[0],
    to: "",
    subject: "Checkout redesign: final specs",
    preview:
      "I have attached the final flows and the updated icon set. Everything is ready for engineering handoff.",
    time: "9:42 AM",
    date: "Sun, Nov 29, 9:42 AM",
    unread: true,
    labels: ["design", "product"],
    body: [
      "Hi Alex,",
      "The final checkout specs are attached. The biggest change since the last review is that we collapsed shipping and payment into a single step, which tested noticeably better with the five people we ran through it on Thursday.",
      "The icon set is updated too, with the new outlined cards and a clearer error state for declined payments. Spacing follows the 4px grid everywhere, so engineering should not need to guess.",
      "If you can skim the flows before Monday's sync, I can fold any comments in before we hand it over.",
      "Thanks,\nMaya",
    ],
    attachments: [
      { name: "checkout-flows-v4.pdf", size: "2.4 MB" },
      { name: "icon-set.zip", size: "860 KB" },
    ],
  },
  {
    id: "m2",
    folder: "inbox",
    from: "Daniel Okafor",
    email: "daniel@northwind.example",
    initials: "DO",
    gradient: GRADIENTS[1],
    to: "",
    subject: "Q4 roadmap review moved to Tuesday",
    preview:
      "Heads up: the review slot clashes with the customer call, so I moved it to Tuesday at 11:00.",
    time: "8:15 AM",
    date: "Sun, Nov 29, 8:15 AM",
    unread: true,
    labels: ["product"],
    body: [
      "Hi Alex,",
      "Heads up: the roadmap review clashed with the customer call on Monday, so I moved it to Tuesday at 11:00. The invite is already updated.",
      "Please bring your estimate for the team invites work. I would like to decide whether it fits in this quarter or slips to January.",
      "Daniel",
    ],
  },
  {
    id: "m3",
    folder: "inbox",
    from: "Ledgerly Billing",
    email: "billing@ledgerly.example",
    initials: "LB",
    gradient: GRADIENTS[2],
    to: "",
    subject: "Your invoice for November is ready",
    preview:
      "Invoice #2041 for 14 seats is now available. The amount will be charged on December 1.",
    time: "7:03 AM",
    date: "Sun, Nov 29, 7:03 AM",
    unread: true,
    labels: ["billing"],
    body: [
      "Hello Alex,",
      "Your invoice for November is ready. Invoice #2041 covers 14 seats on the Team plan and totals $336.00.",
      "The amount will be charged to the card on file on December 1. You can download the PDF below or review the line items in your billing settings.",
      "Ledgerly Billing",
    ],
    attachments: [{ name: "invoice-2041.pdf", size: "128 KB" }],
  },
  {
    id: "m4",
    folder: "inbox",
    from: "Priya Raman",
    email: "priya@northwind.example",
    initials: "PR",
    gradient: GRADIENTS[3],
    to: "",
    subject: "Re: Onboarding survey results",
    preview:
      "Thanks for the quick turnaround. The drop-off at step three matches what we saw in the session recordings.",
    time: "Yesterday",
    date: "Sat, Nov 28, 4:51 PM",
    unread: false,
    labels: ["product"],
    body: [
      "Thanks for the quick turnaround, Alex.",
      "The drop-off at step three matches what we saw in the session recordings: people hesitate when asked to invite teammates before they have created anything. Let's make that step skippable and revisit the numbers in two weeks.",
      "I will write up the experiment and share it tomorrow.",
      "Priya",
    ],
  },
  {
    id: "m5",
    folder: "inbox",
    from: "Sofia Alvarez",
    email: "sofia@northwind.example",
    initials: "SA",
    gradient: GRADIENTS[4],
    to: "",
    subject: "Brand colours, round 2",
    preview:
      "Here are three palette options with contrast ratios. I would lean towards the second one.",
    time: "Yesterday",
    date: "Sat, Nov 28, 11:20 AM",
    unread: true,
    labels: ["design"],
    body: [
      "Hi Alex,",
      "Here are the three palette options we discussed, each with contrast ratios for body text and buttons. All of them pass AA on white and on the dark background.",
      "I would lean towards the second one: the accent is calmer, and it still stands out in charts. Happy to adjust if you prefer something warmer.",
      "Sofia",
    ],
  },
  {
    id: "m6",
    folder: "inbox",
    from: "Tom Becker",
    email: "tom@mail.example",
    initials: "TB",
    gradient: GRADIENTS[5],
    to: "",
    subject: "Dinner on Friday?",
    preview:
      "We are thinking of the Italian place near the station around 7:30. Does that work for you?",
    time: "Yesterday",
    date: "Sat, Nov 28, 9:05 AM",
    unread: false,
    labels: ["personal"],
    body: [
      "Hey Alex,",
      "We are thinking of the Italian place near the station on Friday, around 7:30. Lena says she can book a table for six if you let her know by Wednesday.",
      "Let me know if that works!",
      "Tom",
    ],
  },
  {
    id: "m7",
    folder: "inbox",
    from: "Jonas Weber",
    email: "jonas@northwind.example",
    initials: "JW",
    gradient: GRADIENTS[0],
    to: "",
    subject: "Webhook retries are live",
    preview:
      "Retries with exponential backoff shipped to production this morning. Failed deliveries now retry for 24 hours.",
    time: "Nov 26",
    date: "Thu, Nov 26, 10:34 AM",
    unread: false,
    labels: ["product"],
    body: [
      "Team,",
      "Retries with exponential backoff shipped to production this morning. Failed webhook deliveries now retry for up to 24 hours, and every attempt shows up in the delivery log.",
      "I added a short note to the docs. Let me know if anything looks off on your side.",
      "Jonas",
    ],
  },
  {
    id: "m8",
    folder: "inbox",
    from: "Northbeam Hosting",
    email: "status@northbeam.example",
    initials: "NH",
    gradient: GRADIENTS[1],
    to: "",
    subject: "Scheduled maintenance on December 3",
    preview:
      "We will upgrade the database cluster between 02:00 and 03:30 UTC. Brief read-only periods are expected.",
    time: "Nov 25",
    date: "Wed, Nov 25, 3:12 PM",
    unread: false,
    labels: [],
    body: [
      "Hello,",
      "We will upgrade the database cluster in your region on December 3 between 02:00 and 03:30 UTC. You may notice brief read-only periods of up to two minutes.",
      "No action is required. Live updates will be posted on our status page.",
    ],
  },
  {
    id: "m9",
    folder: "inbox",
    from: "Hannah Lee",
    email: "hannah@northwind.example",
    initials: "HL",
    gradient: GRADIENTS[2],
    to: "",
    subject: "Welcome to the team, Sam!",
    preview:
      "Sam starts on Monday. Could you set up a 30 minute intro for them sometime this week?",
    time: "Nov 24",
    date: "Tue, Nov 24, 1:48 PM",
    unread: false,
    labels: ["personal"],
    body: [
      "Hi Alex,",
      "Sam starts on Monday and will be sitting with the product team. Could you set up a 30 minute intro for them sometime this week and share the onboarding doc?",
      "Thank you!",
      "Hannah",
    ],
  },
  {
    id: "m10",
    folder: "inbox",
    from: "Ledgerly Billing",
    email: "billing@ledgerly.example",
    initials: "LB",
    gradient: GRADIENTS[2],
    to: "",
    subject: "The card ending 4242 expires soon",
    preview:
      "The card on file expires at the end of next month. Update it to avoid an interruption.",
    time: "Nov 22",
    date: "Sun, Nov 22, 9:00 AM",
    unread: false,
    labels: ["billing"],
    body: [
      "Hello Alex,",
      "The card ending in 4242 expires at the end of next month. To avoid an interruption, please add a new payment method in your billing settings.",
      "Ledgerly Billing",
    ],
  },
  {
    id: "m11",
    folder: "sent",
    from: "Alex Morgan",
    email: "alex@northwind.example",
    initials: "AM",
    gradient: GRADIENTS[3],
    to: "Daniel Okafor",
    subject: "Re: Q4 roadmap draft",
    preview: "Looks good to me. One question about the invites timeline.",
    time: "Nov 21",
    date: "Sat, Nov 21, 5:30 PM",
    unread: false,
    labels: ["product"],
    body: [
      "Looks good to me, Daniel. One question about the invites timeline: are we assuming the permissions rework lands first?",
      "Alex",
    ],
  },
  {
    id: "m12",
    folder: "drafts",
    from: "Alex Morgan",
    email: "alex@northwind.example",
    initials: "AM",
    gradient: GRADIENTS[3],
    to: "Priya Raman",
    subject: "Experiment plan: skippable invites",
    preview:
      "Draft: hypothesis, metrics, and rollout plan for the invite step.",
    time: "Nov 20",
    date: "Fri, Nov 20, 6:12 PM",
    unread: false,
    labels: ["product"],
    body: [
      "Hypothesis: making the invite step skippable increases activation without lowering invites per account.",
      "Metrics and rollout plan to follow.",
    ],
  },
  {
    id: "m13",
    folder: "archive",
    from: "Maya Chen",
    email: "maya@northwind.example",
    initials: "MC",
    gradient: GRADIENTS[0],
    to: "",
    subject: "Design review notes",
    preview: "Notes from Wednesday's review are in the shared doc.",
    time: "Nov 12",
    date: "Thu, Nov 12, 2:05 PM",
    unread: false,
    labels: ["design"],
    body: ["Notes from Wednesday's review are in the shared doc. Maya"],
  },
  {
    id: "m14",
    folder: "spam",
    from: "Prize Desk",
    email: "no-reply@prizes.example",
    initials: "PD",
    gradient: GRADIENTS[4],
    to: "",
    subject: "You have been selected!",
    preview: "Claim your reward before it expires.",
    time: "Nov 10",
    date: "Tue, Nov 10, 4:00 AM",
    unread: false,
    labels: [],
    body: ["Claim your reward before it expires."],
  },
];
