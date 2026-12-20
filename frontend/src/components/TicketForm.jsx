import { useState } from 'react';
import { X } from 'lucide-react';

function TicketForm({ ticket, onSubmit, onClose }) {
    const [form, setForm] = useState({
        title: ticket?.title || '',
        description: ticket?.description || '',
        priority: ticket?.priority || 'Medium',
        status: ticket?.status || 'Open'
    });

    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.title.trim() || !form.description.trim()) {
            setError('Title and description are required.');
            return;
        }

        if (form.title.trim().length > 150) {
            setError('Title cannot exceed 150 characters.');
            return;
        }

        if (form.description.trim().length > 2000) {
            setError('Description cannot exceed 2000 characters.');
            return;
        }

        setSaving(true);

        try {
            await onSubmit({
                ...form,
                title: form.title.trim(),
                description: form.description.trim()
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to save ticket. Please try again.'
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div
                className="ticket-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="form-heading"
            >
                <div className="modal-header">
                    <h2 id="form-heading">
                        {ticket ? 'Edit Ticket' : 'Create New Ticket'}
                    </h2>

                    <button
                        type="button"
                        className="close-btn"
                        onClick={onClose}
                        disabled={saving}
                        aria-label="Close form"
                    >
                        <X size={22} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    {error && (
                        <div className="form-error" role="alert">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="title">Ticket Title</label>
                        <input
                            id="title"
                            type="text"
                            name="title"
                            placeholder="Enter ticket title"
                            value={form.title}
                            onChange={handleChange}
                            maxLength={150}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">
                            Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            placeholder="Describe the issue..."
                            value={form.description}
                            onChange={handleChange}
                            rows={4}
                            maxLength={2000}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="priority">Priority</label>

                            <select
                                id="priority"
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="status">Status</label>

                            <select
                                id="status"
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="Open">Open</option>
                                <option value="In Progress">
                                    In Progress
                                </option>
                                <option value="Resolved">
                                    Resolved
                                </option>
                            </select>
                        </div>
                    </div>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-btn"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-btn"
                            disabled={saving}
                        >
                            {saving
                                ? 'Saving...'
                                : ticket
                                    ? 'Update Ticket'
                                    : 'Create Ticket'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default TicketForm;