import {
  ShieldAlert,
  Copy,
  AlertTriangle,
  MonitorSmartphone,
} from "lucide-react";

export const securityScoreData = {
  score: 20,
  status: "At risk",
  description: "Change the passwords below to raise your score.",
  strokeDasharray: "54 270",
};

export const passwordIssuesData = [
  {
    id: "breached",
    title: "Breached",
    count: 1,
    Icon: ShieldAlert,
    variant: "danger",
    footerText: "Found in known data leaks. Change these passwords right away.",
    items: [{ id: "1", name: "Netflix", username: "jordanb@personal.com" }],
  },
  {
    id: "reused",
    title: "Reused passwords",
    count: 3,
    Icon: Copy,
    variant: "info",
    footerText:
      "Same password used on more than one site. Give each one its own.",
    items: [
      { id: "1", name: "Netflix", username: "jordanb@personal.com" },
      { id: "2", name: "Dropbox", username: "jordanb@personal.com" },
      { id: "3", name: "Reddit", username: "jblake_dev" },
    ],
  },
  {
    id: "weak",
    title: "Weak passwords",
    count: 7,
    Icon: AlertTriangle,
    variant: "warning",
    footerText: "+ 4 more. Fix these first and the rest will show up here.",
    items: [
      { id: "1", name: "GitHub", username: "jblake-dev" },
      { id: "2", name: "Spotify", username: "jordan.blake@company.com" },
      { id: "3", name: "Zoom", username: "jordan.blake@company.com" },
    ],
  },
];

export const protectionSettingsData = [
  {
    id: "2fa",
    title: "Two-factor authentication",
    description: "Adds a second step when you sign in",
    type: "toggle",
    defaultEnabled: true,
  },
  {
    id: "biometric",
    title: "Biometric unlock",
    description: "Use fingerprint or face on supported devices",
    type: "toggle",
    defaultEnabled: true,
  },
  {
    id: "recovery-key",
    title: "Recovery key",
    description: "Use it to regain access if you forget your master password",
    type: "button",
    buttonText: "View",
  },
  {
    id: "master-password",
    title: "Master password",
    description: "Last changed 3 months ago",
    type: "button",
    buttonText: "Change",
  },
];

export const activeSessionsData = [
  {
    id: "session-1",
    device: "Chrome on Windows",
    location: "Bengaluru",
    status: "Active now",
    isCurrentDevice: true,
    Icon: MonitorSmartphone,
  },
  {
    id: "session-2",
    device: "Safari on iPhone",
    location: "Bengaluru",
    status: "2 days ago",
    isCurrentDevice: false,
    Icon: MonitorSmartphone,
  },
];
