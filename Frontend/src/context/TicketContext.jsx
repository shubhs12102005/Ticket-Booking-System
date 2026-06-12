import React, { createContext, useState } from 'react';
import api from '../api/axios.js';
import toast from 'react-hot-toast';

export const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [currentTicket, setCurrentTicket] = useState(null);
  const [loading, setLoading] = useState(false);

  // Calculate statistics directly from the loaded tickets
  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'Open').length,
    inProgress: tickets.filter(t => t.status === 'In Progress').length,
    closed: tickets.filter(t => t.status === 'Closed').length
  };

  // Get tickets from b
  const fetchTickets = async (params = {}) => {
    setLoading(true);
    try {
      const response = await api.get('/tickets', { params });
      setTickets(response.data.data);
    } catch (error) {
      toast.error('Error fetching tickets');
    } finally {
      setLoading(false);
    }
  };

  // Get a single ticket by ID
  const getTicket = async (id) => {
    setLoading(true);
    try {
      const response = await api.get(`/tickets/${id}`);
      setCurrentTicket(response.data.data);
      return response.data.data;
    } catch (error) {
      toast.error('Error fetching ticket details');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Create a new ticket
  const createTicket = async (ticketData) => {
    setLoading(true);
    try {
      const response = await api.post('/tickets', ticketData);
      setTickets([response.data.ticket, ...tickets]); // Add new ticket to list
      toast.success(`Ticket ${response.data.ticketId} created!`);
      return response.data;
    } catch (error) {
      toast.error('Error creating ticket');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Update an existing ticket
  const updateTicket = async (id, updateData) => {
    setLoading(true);
    try {
      const response = await api.put(`/tickets/${id}`, updateData);
      const updatedTicket = response.data.data;
      
      setCurrentTicket(updatedTicket);
      
      // Update the ticket inside the tickets array
      const updatedTicketsList = tickets.map(t => 
        t.ticketId === id ? updatedTicket : t
      );
      setTickets(updatedTicketsList);
      
      toast.success('Ticket updated!');
      return updatedTicket;
    } catch (error) {
      toast.error('Error updating ticket');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return (
    <TicketContext.Provider
      value={{
        tickets,
        currentTicket,
        loading,
        stats,
        fetchTickets,
        getTicket,
        createTicket,
        updateTicket,
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};
