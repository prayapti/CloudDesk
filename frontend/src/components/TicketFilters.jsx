import { Search } from 'lucide-react';

function TicketFilters({
    search,
    setSearch,
    priority,
    setPriority,
    status,
    setStatus
}) {
    return (
        <div className="ticket-filters">

            <div className="search-box">
                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search tickets..."
                    aria-label="Search tickets"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <select
                aria-label="Filter by priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
            </select>

            <select
                aria-label="Filter by status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option value="">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
            </select>

        </div>
    );
}

export default TicketFilters;