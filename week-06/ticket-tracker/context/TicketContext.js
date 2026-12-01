import { createContext, useContext, useState } from 'react';
import { initialTickets } from '../data/tickets';

const TicketContext = createContext(null);

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState(initialTickets);

  const addTicket = (title, location) =>
    setTickets((previous) => [
      ...previous,
      { id: String(101 + previous.length), title, location, status: 'Bekliyor' },
    ]);

  return <TicketContext.Provider value={{ tickets, addTicket }}>{children}</TicketContext.Provider>;
}

export const useTickets = () => useContext(TicketContext);
