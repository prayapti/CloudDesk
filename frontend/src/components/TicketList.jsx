import { Pencil, Trash2, Inbox } from 'lucide-react';

function TicketList({ tickets, onEdit, onDelete }) {
    if (tickets.length === 0) {
        return (
            <div className="empty-state">
                <Inbox size={42} strokeWidth={1.5} />
                <h3>No tickets found</h3>
                <p>Create a new ticket or change your filters.</p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="ticket-table">
                <thead>
                    <tr>
                        <th>Ticket Details</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Created Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {tickets.map((ticket) => (
                        <tr key={ticket._id}>
                            <td>
                                <div className="ticket-details">
                                    <h3>{ticket.title}</h3>
                                    <p>{ticket.description}</p>
                                </div>
                            </td>

                            <td>
                                <span
                                    className={`priority-badge ${ticket.priority.toLowerCase()}`}
                                >
                                    {ticket.priority}
                                </span>
                            </td>

                            <td>
                                <span
                                    className={`status-badge ${ticket.status.toLowerCase().replace(/\s+/g, '-')}`}
                                >
                                    <span className="status-dot" />
                                    {ticket.status}
                                </span>
                            </td>

                            <td className="ticket-date">
                                {new Date(ticket.createdAt)
                                    .toLocaleDateString('en-IN', {
                                        day: 'numeric',
                                        month: 'short',
                                        year: 'numeric'
                                    })}
                            </td>

                            <td>
                                <div className="ticket-actions">
                                    <button
                                        type="button"
                                        className="edit-btn"
                                        onClick={() => onEdit(ticket)}
                                        title="Edit ticket"
                                        aria-label={`Edit ${ticket.title}`}
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-btn"
                                        onClick={() => onDelete(ticket._id)}
                                        title="Delete ticket"
                                        aria-label={`Delete ${ticket.title}`}
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TicketList;