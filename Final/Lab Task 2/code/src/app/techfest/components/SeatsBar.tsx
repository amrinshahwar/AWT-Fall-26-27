export default function SeatsBar({ booked, seats }: { booked: number; seats: number }) {
    const percent = (booked / seats) * 100;
    const isFull = booked === seats;

    return (
        <div className="bg-gray-200 rounded-full h-2">
            <div
                className={isFull ? "bg-red-500 h-2 rounded-full" : "bg-blue-500 h-2 rounded-full"}
                style={{ width: `${percent}%` }}
            ></div>
        </div>
    );
}