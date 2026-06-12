import Ticket from '../models/Ticket.js';

// @desc    Create new ticket
// @route   POST /api/tickets
// @access  Public
export const createTicket = async (req, res, next) => {
  try {
    const { customerName, customerEmail, subject, description } = req.body;

    if (!customerName || !customerEmail || !subject || !description) {
      res.status(400);
      throw new Error('Please add all fields');
    }

    const ticket = await Ticket.create({
      customerName,
      customerEmail,
      subject,
      description
    });

    res.status(201).json({
      success: true,
      ticketId: ticket.ticketId,
      ticket
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tickets with search and filter
// @route   GET /api/tickets
// @access  Public
export const getTickets = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    
    let query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { ticketId: { $regex: search, $options: 'i' } },
        { customerName: { $regex: search, $options: 'i' } },
        { customerEmail: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const tickets = await Ticket.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single ticket by ID
// @route   GET /api/tickets/:ticketId
// @access  Public
export const getTicketById = async (req, res, next) => {
  try {
    const ticket = await Ticket.findOne({ ticketId: req.params.ticketId });

    if (!ticket) {
      res.status(404);
      throw new Error('Ticket not found');
    }

    res.status(200).json({
      success: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update ticket status and/or add note
// @route   PUT /api/tickets/:ticketId
// @access  Public
export const updateTicket = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    
    let ticket = await Ticket.findOne({ ticketId: req.params.ticketId });

    if (!ticket) {
      res.status(404);
      throw new Error('Ticket not found');
    }

    if (status) {
      // Validate status
      const validStatuses = ['Open', 'In Progress', 'Closed'];
      if (!validStatuses.includes(status)) {
        res.status(400);
        throw new Error('Invalid status value');
      }
      ticket.status = status;
    }

    if (note) {
      ticket.notes.push({ text: note });
    }

    await ticket.save();

    res.status(200).json({
      success: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
};
