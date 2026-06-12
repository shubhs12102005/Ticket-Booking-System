import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Note text is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const ticketSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    unique: true,
  },
  customerName: {
    type: String,
    required: [true, 'Customer name is required']
  },
  customerEmail: {
    type: String,
    required: [true, 'Customer email is required'],
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  subject: {
    type: String,
    required: [true, 'Subject is required']
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Closed'],
    default: 'Open'
  },
  notes: [noteSchema],
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

// Auto-generate ticketId before saving a new ticket
ticketSchema.pre('save', async function () {
  if (!this.isNew) {
    return;
  }

  // Find the latest ticket to determine the next ID
  const lastTicket = await this.constructor.findOne({}, {}, { sort: { 'createdAt': -1 } });
  
  let nextIdNumber = 1;
  if (lastTicket && lastTicket.ticketId) {
    const parts = lastTicket.ticketId.split('-');
    if (parts.length === 2) {
      nextIdNumber = parseInt(parts[1], 10) + 1;
    }
  }

  // Format like TKT-001, TKT-010, etc.
  const formattedNumber = nextIdNumber.toString().padStart(3, '0');
  this.ticketId = `TKT-${formattedNumber}`;
});

const Ticket = mongoose.model('Ticket', ticketSchema);

export default Ticket;
