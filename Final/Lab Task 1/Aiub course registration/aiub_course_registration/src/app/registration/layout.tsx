import Link from "next/link";
import type { ReactNode } from "react";

function Header() {
    return (
        <header className="bg-blue-900 p-4 text-white">
            <h1 className="text-2xl font-bold">AIUB Course Registration System</h1>

            <nav className="mt-3 flex gap-5">
                <Link href="/registration">Home</Link>
                <Link href="/registration/courses">Courses</Link>
                <Link href="/registration/courses/CSC-2211">Course Detail</Link>
                <Link href="/registration/register">Register</Link>
            </nav>
        </header>
    );
}

export default function RegistrationLayout({ children, }: { children: ReactNode; }) {
    return (
        <div className="min-h-screen bg-gray-100 text-black">
            <Header />
            <main className="p-5">{children}</main>
        </div>
    );
}