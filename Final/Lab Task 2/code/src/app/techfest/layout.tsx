import Link from "next/link";

export default function TechFestLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <nav className="flex justify-between items-center bg-slate-900 text-white px-6 py-4">
                <h1 className="text-xl font-bold">AIUB Tech Fest</h1>
                <div className="flex gap-4">
                    <Link href="/techfest" className="hover:text-sky-400">Home</Link>
                    <Link href="/techfest/events" className="hover:text-sky-400">Events</Link>
                    <Link href="/techfest/register" className="hover:text-sky-400">Register</Link>
                </div>
            </nav>

            <main className="p-6">{children}</main>
        </div>
    );
}