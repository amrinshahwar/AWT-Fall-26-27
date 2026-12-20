import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
    return (
        <div>
            <div className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-2xl p-10 text-white">
                <h1 className="text-4xl md:text-5xl font-bold">AIUB Tech Fest 2026</h1>
                <p className="mt-2">Join coding contests, workshops and showcases.</p>
                <Link href="/techfest/register" className="inline-block mt-4 bg-white text-blue-700 px-4 py-2 rounded-lg">Register now</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white border rounded-xl p-6 text-center">
                    <p className="text-3xl font-bold">6</p>
                    <p>Events</p>
                </div>
                <div className="bg-white border rounded-xl p-6 text-center">
                    <p className="text-3xl font-bold">3</p>
                    <p>Categories</p>
                </div>
                <div className="bg-white border rounded-xl p-6 text-center">
                    <p className="text-3xl font-bold">4</p>
                    <p>Days</p>
                </div>
            </div>
            <h2 className="text-2xl font-bold mt-8 mb-4">Featured Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.slice(0, 3).map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
}