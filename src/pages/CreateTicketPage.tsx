import { Ticket } from "../types/ticket";
import TicketForm from "../components/TicketForm";

type CreateTicketPageProps = {
  onCreateTicket: (ticket: Ticket) => void;
  onUpdateTicket: (ticket: Ticket) => void;
  editingTicket: Ticket | null;
};

const CreateTicketPage = ({ onCreateTicket, onUpdateTicket, editingTicket }: CreateTicketPageProps) => {
  return (
    <div className="page">
      <TicketForm
        onCreateTicket={onCreateTicket}
        onUpdateTicket={onUpdateTicket}
        editingTicket={editingTicket}
      />
    </div>
  );
};

export default CreateTicketPage;
