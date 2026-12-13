import Link from "next/link";
import { initialCourses, MAX_SEATS, type Course } from "../data";
function CourseRow({ course }: { course: Course }) {
    return (
        <tr className="border-b">
            <td className="p-2">
                <Link href={`/registration/courses/${course.code.replace(" ", "-")}`} className="text-blue-700 underline">{course.code}</Link>
            </td>

            <td className="p-2">{course.name}</td>
            <td className="p-2">{course.credits}</td>

            <td className="p-2">{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>

            <td className="p-2">{course.enrolled}/{MAX_SEATS}</td>

            <td className="p-2">{course.enrolled >= MAX_SEATS ? (
                <span className="text-red-600">FULL</span>
            ) : (
                <span className="text-green-700">
                    {MAX_SEATS - course.enrolled} seats left
                </span>
            )}
            </td>
        </tr>
    );
}

export default function CoursesPage() {
    return (
        <div>
            <h1 className="mb-4 text-2xl font-bold">Offered Courses</h1>

            <table className="w-full border bg-white text-left">
                <thead className="bg-blue-900 text-white">
                    <tr>
                        <th className="p-2">Code</th>
                        <th className="p-2">Course Name</th>
                        <th className="p-2">Credits</th>
                        <th className="p-2">Prerequisite</th>
                        <th className="p-2">Seats</th>
                        <th className="p-2">Status</th>
                    </tr>
                </thead>

                <tbody>
                    {initialCourses.map((c) => (
                        <CourseRow key={c.code} course={c} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}