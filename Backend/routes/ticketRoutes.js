import express from 'express';
import { createTicket, getTickets, getTicketById, updateTicket } from '../controllers/ticketController.js';

const router = express.Router();

router.route('/').get(getTickets).post(createTicket);

router.route('/:ticketId').get(getTicketById).put(updateTicket);

export default router;
