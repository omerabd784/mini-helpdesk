import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Ticket } from "./types/ticket";
import mockTickets from "./data/mockTickets";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import TicketListPage from "./pages/TicketListPage";
import CreateTicketPage from "./pages/CreateTicketPage";

function App() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);

  const handleCreateTicket = (newTicket: Ticket) => {
    setTickets((prev) => [newTicket, ...prev]);
    setEditingTicket(null);
  };

  const handleUpdateTicket = (updatedTicket: Ticket) => {
    setTickets((prev) =>
      prev.map((ticket) => (ticket.id === updatedTicket.id ? updatedTicket : ticket))
    );
    setEditingTicket(null);
  };

  const handleDeleteTicket = (id: number) => {
    setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
  };

  const handleEditTicket = (ticket: Ticket) => {
    setEditingTicket(ticket);
  };

  return (
    <BrowserRouter>
      <Header />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <TicketListPage
                tickets={tickets}
                onDelete={handleDeleteTicket}
                onEdit={handleEditTicket}
              />
            }
          />
          <Route
            path="/create"
            element={
              <CreateTicketPage
                onCreateTicket={handleCreateTicket}
                onUpdateTicket={handleUpdateTicket}
                editingTicket={editingTicket}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
