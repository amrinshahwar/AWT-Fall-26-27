"use client";
import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";
export default function EventsPage() {
    const [selected, setSelected] = useState("All");
    const filteredEvents =
        selected === "All" ? events : events.filter((e) => e.category === selected);
    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Events</h1>
            <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelected(cat)}
                        className={
                            selected === cat
                                ? "rounded-full px-4 py-2 border border-blue-600 bg-blue-600 text-white"
                                : "rounded-full px-4 py-2 border border-blue-600 text-blue-600"
                        }
                    >
                        {cat}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
}