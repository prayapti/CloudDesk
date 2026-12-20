const Ticket = require('../models/Ticket');

// 1. Create a new ticket
const createTicket = async (req, res, next) => {
    try {
        // Validate request body
        if (!req.body || typeof req.body !== 'object' ||
            Array.isArray(req.body) ||
            Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: 'Request body is required'
            });
        }

        const { title, description, priority, status } = req.body;

        const ticket = await Ticket.create({
            title,
            description,
            priority,
            status
        });

        res.status(201).json(ticket);
    } catch (error) {
        next(error);
    }
};

// 2. Get all tickets with search and filters
const getTickets = async (req, res, next) => {
    try {
        const { search, priority, status } = req.query;

        const filter = {};

        if (priority) {
            if (!['Low', 'Medium', 'High'].includes(priority)) {
                return res.status(400).json({
                    message: 'Invalid priority'
                });
            }

            filter.priority = priority;
        }

        if (status) {
            if (!['Open', 'In Progress', 'Resolved'].includes(status)) {
                return res.status(400).json({
                    message: 'Invalid status'
                });
            }

            filter.status = status;
        }

        if (search) {
            if (typeof search !== 'string') {
                return res.status(400).json({
                    message: 'Invalid search query'
                });
            }

            const escapedSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g, '\\$&'
            );

            filter.$or = [
                { title: { $regex: escapedSearch, $options: 'i' } },
                { description: { $regex: escapedSearch, $options: 'i' } }
            ];
        }

        const tickets = await Ticket.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json(tickets);
    } catch (error) {
        next(error);
    }
};

// 3. Get a single ticket by ID
const getTicketById = async (req, res, next) => {
    try {
        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                message: 'Ticket not found'
            });
        }

        res.status(200).json(ticket);
    } catch (error) {
        next(error);
    }
};

// 4. Update an existing ticket
const updateTicket = async (req, res, next) => {
    try {
        // Validate request body
        if (!req.body || typeof req.body !== 'object' ||
            Array.isArray(req.body) ||
            Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: 'Request body is required'
            });
        }

        const { title, description, priority, status } = req.body;

        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                message: 'Ticket not found'
            });
        }

        if (title !== undefined) ticket.title = title;
        if (description !== undefined) ticket.description = description;
        if (priority !== undefined) ticket.priority = priority;
        if (status !== undefined) ticket.status = status;

        const updatedTicket = await ticket.save();

        res.status(200).json(updatedTicket);
    } catch (error) {
        next(error);
    }
};

// 5. Delete a ticket
const deleteTicket = async (req, res, next) => {
    try {
        const ticket = await Ticket.findByIdAndDelete(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                message: 'Ticket not found'
            });
        }

        res.status(200).json({
            message: 'Ticket deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// Export all controller functions
module.exports = {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    deleteTicket
};