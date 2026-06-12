import React, { useEffect, useContext } from 'react';
import { TicketContext } from '../context/TicketContext';
import StatsCards from '../components/StatsCards';
import LoadingSpinner from '../components/LoadingSpinner';
import { Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { format } from 'date-fns';

const Dashboard = () => {
  const { stats, tickets, fetchTickets, loading } = useContext(TicketContext);

  useEffect(() => {
    // Fetch all tickets to display recent ones and calculate stats
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading && !tickets.length) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1">Welcome back. Here is what's happening with your support tickets today.</p>
      </div>

      <StatsCards stats={stats} />

      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Recent Tickets</h2>
          <Link to="/tickets" className="text-sm font-medium text-primary-600 hover:text-primary-700">
            View all →
          </Link>
        </div>

        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Ticket ID</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {tickets.slice(0, 5).map((ticket) => (
                  <tr key={ticket._id} className="table-row-hover">
                    <td className="px-6 py-4">
                      <Link to={`/tickets/${ticket.ticketId}`} className="text-primary-600 hover:text-primary-800 font-medium">
                        {ticket.ticketId}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-slate-900 font-medium">{ticket.subject}</td>
                    <td className="px-6 py-4 text-slate-500">{ticket.customerName}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-sm">
                      {format(new Date(ticket.createdAt), 'MMM d, yyyy')}
                    </td>
                  </tr>
                ))}
                {tickets.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                      No recent tickets found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
