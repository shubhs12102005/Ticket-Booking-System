import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TicketContext } from '../context/TicketContext';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { format } from 'date-fns';
import { ArrowLeft, MessageSquare, Clock, Send, RefreshCw } from 'lucide-react';

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTicket, updateTicket, currentTicket, loading } = useContext(TicketContext);
  
  const [noteText, setNoteText] = useState('');
  const [statusUpdating, setStatusUpdating] = useState(false);

  useEffect(() => {
    getTicket(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    setStatusUpdating(true);
    await updateTicket(id, { status: newStatus });
    setStatusUpdating(false);
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;

    await updateTicket(id, { note: noteText });
    setNoteText('');
  };

  if (loading && !currentTicket) return <LoadingSpinner />;
  
  if (!currentTicket) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-slate-900">Ticket not found</h2>
        <button onClick={() => navigate('/tickets')} className="mt-4 text-primary-600 hover:text-primary-700 font-medium">
          ← Back to tickets
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button 
        onClick={() => navigate('/tickets')}
        className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Tickets
      </button>

      {/* Header Info */}
      <div className="glass-panel p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-slate-900">{currentTicket.ticketId}</h1>
              <StatusBadge status={currentTicket.status} />
            </div>
            <h2 className="text-lg font-medium text-slate-700">{currentTicket.subject}</h2>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500 mr-2">Change Status:</span>
            <select
              value={currentTicket.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={statusUpdating}
              className="px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm bg-slate-50 disabled:opacity-50"
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Closed">Closed</option>
            </select>
            {statusUpdating && <RefreshCw className="w-4 h-4 animate-spin text-slate-400" />}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Customer Details</p>
            <p className="font-medium text-slate-900">{currentTicket.customerName}</p>
            <p className="text-sm text-slate-600">{currentTicket.customerEmail}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-sm font-medium text-slate-500 mb-1">Timeline Info</p>
            <p className="text-sm text-slate-900 flex items-center sm:justify-end gap-1">
              <Clock className="w-4 h-4 text-slate-400" />
              Created: {format(new Date(currentTicket.createdAt), 'MMM d, yyyy h:mm a')}
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Updated: {format(new Date(currentTicket.updatedAt), 'MMM d, yyyy h:mm a')}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="glass-panel p-6 sm:p-8">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary-500" />
          Original Description
        </h3>
        <div className="bg-slate-50 rounded-lg p-4 text-slate-800 whitespace-pre-wrap border border-slate-100">
          {currentTicket.description}
        </div>
      </div>

      {/* Activity Timeline / Notes */}
      <div className="glass-panel p-6 sm:p-8">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Activity & Notes</h3>
        
        <div className="space-y-6 mb-8">
          {currentTicket.notes && currentTicket.notes.length > 0 ? (
            currentTicket.notes.map((note) => (
              <div key={note._id} className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-700 font-bold text-xs">A</span>
                  </div>
                </div>
                <div className="flex-1 bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-sm text-slate-900">Support Agent</span>
                    <span className="text-xs text-slate-500">
                      {format(new Date(note.createdAt), 'MMM d, yyyy h:mm a')}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">{note.text}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-500 py-4">No notes added yet.</p>
          )}
        </div>

        {/* Add Note Form */}
        <form onSubmit={handleAddNote} className="mt-6 pt-6 border-t border-slate-100">
          <label className="block text-sm font-medium text-slate-700 mb-2">Add a Note</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Type your note here..."
              className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none min-h-[80px] text-sm"
            />
            <button
              type="submit"
              disabled={!noteText.trim() || statusUpdating}
              className="sm:self-end px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center gap-2 min-w-[120px]"
            >
              <Send className="w-4 h-4" />
              Add Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketDetails;
