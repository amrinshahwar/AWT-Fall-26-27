import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
    id: number;
    title: string;
    category: string;
    date: string;
    venue: string;
    seats: number;
    booked: number;
};

export default function EventCard({ event }: { event: Event }) {
    const isFull = event.booked === event.seats;

    return (
        <div className="rounded-xl border bg-white p-5 shadow hover:shadow-xl">
            <CategoryBadge category={event.category} />
            <h3 className="text-lg font-bold mt-3">{event.title}</h3>
            <p className="text-gray-600">{event.date}</p>
            <p className="text-gray-600 mb-3">{event.venue}</p>

            <SeatsBar booked={event.booked} seats={event.seats} />

            <button
                disabled={isFull}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
                {isFull ? "Sold out" : "Book"}
            </button>
        </div>
    );
}