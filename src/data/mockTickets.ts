import { Ticket } from "../types/ticket";

const mockTickets: Ticket[] = [
  {
    id: 1,
    subject: "Cannot login to account",
    description: "User is unable to login using correct credentials.",
    priority: "High",
    status: "Open",
    createdAt: "2026-03-26",
  },
  {
    id: 2,
    subject: "Password reset email not received",
    description: "User requested a password reset but never received the email.",
    priority: "Medium",
    status: "In Progress",
    createdAt: "2026-03-27",
  },
  {
    id: 3,
    subject: "Dashboard not loading properly",
    description: "The main dashboard page shows a blank screen after login.",
    priority: "High",
    status: "Open",
    createdAt: "2026-03-28",
  },
  {
    id: 4,
    subject: "Export to PDF feature broken",
    description: "Clicking the Export button gives a 500 error on all reports.",
    priority: "Medium",
    status: "Closed",
    createdAt: "2026-03-29",
  },
  {
    id: 5,
    subject: "Slow page load on mobile",
    description: "Pages take more than 10 seconds to load on mobile devices.",
    priority: "Low",
    status: "In Progress",
    createdAt: "2026-03-30",
  },
];

export default mockTickets;
