import { useState, useEffect, useCallback } from 'react';
import { Plus, LoaderCircle, AlertCircle } from 'lucide-react';

import Navbar from '../components/Navbar';
import TicketFilters from '../components/TicketFilters';
import TicketForm from '../components/TicketForm';
import TicketList from '../components/TicketList';

import {
    getTickets,
    createTicket,
    updateTicket,
    deleteTicket
} from '../services/ticketService';

function Dashboard() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [search, setSearch] = useState('');
    const [priority, setPriority] = useState('');
    const [status, setStatus] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState(null);

    // Fetch tickets from backend
    const fetchTickets = useCallback(async (signal) => {
        setLoading(true);
        setError('');

        try {
            const params = {};

            if (search.trim()) params.search = search.trim();
            if (priority) params.priority = priority;
            if (status) params.status = status;

            const data = await getTickets(params);

            if (!signal?.aborted) {
                setTickets(data);
            }
        } catch (err) {
            if (!signal?.aborted) {
                setError(
                    err.response?.data?.message ||
                    'Unable to load tickets. Please try again.'
                );
            }
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    }, [search, priority, status]);

    // Fetch tickets whenever filters change
    useEffect(() => {
        const controller = new AbortController();

        const timer = setTimeout(() => {
            fetchTickets(controller.signal);
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [fetchTickets]);

    // Open create form
    const handleCreate = () => {
        setSelectedTicket(null);
        setShowForm(true);
    };

    // Open edit form
    const handleEdit = (ticket) => {
        setSelectedTicket(ticket);
        setShowForm(true);
    };

    // Close form
    const handleClose = () => {
        setShowForm(false);
        setSelectedTicket(null);
    };

    // Create or update ticket
    const handleSubmit = async (ticketData) => {
        if (selectedTicket) {
            await updateTicket(selectedTicket._id, ticketData);
        } else {
            await createTicket(ticketData);
        }

        handleClose();
        await fetchTickets();
    };

    // Delete ticket
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this ticket?'
        );

        if (!confirmed) return;

        try {
            await deleteTicket(id);
            await fetchTickets();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to delete ticket.'
            );
        }
    };

    return (
        <>
            <Navbar />

            <main className="dashboard">

                <div className="dashboard-header">
                    <div>
                        <h2>Support Tickets</h2>
                        <p>
                            Manage, track and resolve IT support requests.
                        </p>
                    </div>

                    <button
                        className="primary-btn"
                        onClick={handleCreate}
                    >
                        <Plus size={19} />
                        New Ticket
                    </button>
                </div>

                <TicketFilters
                    search={search}
                    setSearch={setSearch}
                    priority={priority}
                    setPriority={setPriority}
                    status={status}
                    setStatus={setStatus}
                />

                {error && (
                    <div className="error-banner" role="alert">
                        <AlertCircle size={20} />
                        <span>{error}</span>

                        <button
                            className="secondary-btn"
                            onClick={() => fetchTickets()}
                        >
                            Retry
                        </button>
                    </div>
                )}

                {loading ? (
                    <div className="loading-state" role="status">
                        <LoaderCircle
                            size={30}
                            className="spinner"
                        />
                        <p>Loading tickets...</p>
                    </div>
                ) : (
                    <TicketList
                        tickets={tickets}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}

            </main>

            {showForm && (
                <TicketForm
                    ticket={selectedTicket}
                    onSubmit={handleSubmit}
                    onClose={handleClose}
                />
            )}
        </>
    );
}

export default Dashboard;