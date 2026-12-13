import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({ params, }: {
    params: Promise<{ code: string }>;
}) {
    const { code } = await params;

    const course = initialCourses.find(
        (c) => c.code.replace(" ", "-") === code
    );
    if (!course) {
        notFound();
    }
    const missing = course.prereq.find(
        (p) => !student.completed.includes(p)
    );

    return (
        <div className="rounded border bg-white p-5">
            <h1 className="mb-4 text-2xl font-bold">Course Details</h1>
            <p>Code: {course.code}</p>
            <p>Name: {course.name}</p>
            <p>Credits: {course.credits}</p>
            <p>
                Prerequisite: {course.prereq.length > 0
                    ? course.prereq.join(", ") : "None"}
            </p>
            <p>Seats: {course.enrolled}/{MAX_SEATS}</p>
            <p>
                Status: {course.enrolled >= MAX_SEATS
                    ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}
            </p>
            {missing ? (
                <p className="mt-3 font-semibold text-red-600">Not eligible: missing {missing}</p>
            ) : (
                <p className="mt-3 font-semibold text-green-700">Eligible</p>
            )}

            <div className="mt-4 flex gap-3">
                <Link href="/registration/courses" className="rounded border px-3 py-1">Back to Courses</Link>
                <Link href="/registration/register" className="rounded bg-blue-700 px-3 py-1 text-white">Register</Link>
            </div>
        </div>
    );
}