import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import TicketForm from "../components/TicketForm";
import TicketCard from "../components/TicketCard";

function Dashboard() {
    const [tickets, setTickets] = useState([]);
    const fetchTickets = async () => {
        const res = await API.get(
            "/tickets",
            {
                headers: {
                    Authorization:
                        `Bearer ${localStorage.getItem("token")}`
                }
            }
        );

        setTickets(res.data);
    }
    useEffect(() => {
        fetchTickets();

    }, []);

    return (
        <>
            <Navbar />
            <TicketForm
                reload={fetchTickets}
            />
            <h2>
                All Tickets
            </h2>
            <div className="grid">
                {
                    tickets.map(ticket => (
                        <TicketCard
                            key={ticket._id}
                            ticket={ticket}
                            reload={fetchTickets}
                        />
                    ))
                }

            </div>
        </>
    )
}
export default Dashboard;