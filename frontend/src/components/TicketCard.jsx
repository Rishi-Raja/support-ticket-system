import API from "../api/axios";
function TicketCard({ ticket, reload }) {
    const updateStatus = async (e) => {
        await API.patch(
            `/tickets/${ticket._id}/status`,
            {
                status: e.target.value
            },
            {
                headers: {
                    Authorization:
                        `Bearer ${localStorage.getItem("token")}`
                }
            }
        );
        reload();
    }
    return (
        <div className="card">
            <h3>
                {ticket.title}
            </h3>
            <span>
                Priority:
                {ticket.priority}
            </span>
            <p>
                {ticket.description}
            </p>
            <p>
                Assigned:
                {ticket.assignedTo}
            </p>
            <select
                value={ticket.status}
                onChange={updateStatus}
            >
                <option>
                    Open
                </option>
                <option>
                    In Progress
                </option>
                <option>
                    Closed
                </option>
            </select>
        </div>
    )
}


export default TicketCard;