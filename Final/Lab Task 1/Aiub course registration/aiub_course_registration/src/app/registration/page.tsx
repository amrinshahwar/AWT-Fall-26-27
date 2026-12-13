import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";
function StudentInfo() {
    return (
        <div className="my-4 rounded border bg-white p-3">
            <h2 className="text-xl font-semibold">Student Information</h2>
            <p>Name: {student.name}</p>
            <p>ID: {student.id}</p>
            <p>Completed Courses: {student.completed.join(", ")}</p>
        </div>
    );
}

function Rules() {
    return (
        <div className="my-4 rounded border bg-white p-3">
            <h2 className="text-xl font-semibold">Registration Rules</h2>
            <ol className="list-decimal space-y-2 pl-5">
                <li>Cannot register the same course twice.</li>
                <li>All prerequisites must be completed.</li>
                <li>Maximum {MAX_SEATS} students per course.</li>
                <li>Maximum {MAX_CREDITS} registered credits.</li>
            </ol>
        </div>
    );
}

export default function HomePage() {
    return (
        <div>
            <h1 className="text-3xl font-bold">Welcome, {student.name}</h1>
            <StudentInfo />
            <Rules />
            <Link href="/registration/register" className="inline-block rounded bg-blue-700 px-4 py-2 text-white">Start Registration</Link>
        </div>
    );
}