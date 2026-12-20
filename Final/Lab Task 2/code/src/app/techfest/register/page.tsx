"use client";
import { useState } from "react";
import { events } from "../data";
export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [eventName, setEventName] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const allFilled = name !== "" && email !== "" && eventName !== "";
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSubmitted(true);
    }
    return (
        <div className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg">
            <h1 className="text-2xl font-bold mb-4">Register</h1>
            {submitted && allFilled && (
                <div className="bg-green-50 text-green-800 p-4 rounded-lg mb-4">
                    You are registered for {eventName}!
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <label className="block mb-1">Name</label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={
                        submitted && name === ""
                            ? "w-full border border-red-500 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            : "w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    }
                />
                {submitted && name === "" && <p className="text-red-600 text-sm">Name is required</p>}
                <label className="block mb-1 mt-4">Email</label>
                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={
                        submitted && email === ""
                            ? "w-full border border-red-500 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            : "w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    }
                />
                {submitted && email === "" && <p className="text-red-600 text-sm">Email is required</p>}
                <label className="block mb-1 mt-4">Event</label>
                <select
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    className={
                        submitted && eventName === ""
                            ? "w-full border border-red-500 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            : "w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    }
                >
                    <option value="">Select an event</option>
                    {events.map((event) => (
                        <option key={event.id} value={event.title}>
                            {event.title}
                        </option>
                    ))}
                </select>
                {submitted && eventName === "" && <p className="text-red-600 text-sm">Please select an event</p>}

                <button type="submit" className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">Submit</button>
            </form>
        </div>
    );
}