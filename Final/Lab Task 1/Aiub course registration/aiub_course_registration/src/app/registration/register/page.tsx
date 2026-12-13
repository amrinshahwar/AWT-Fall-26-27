"use client";
import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS, type Course } from "../data";
function CourseRow({ course, onTake, }: {
    course: Course;
    onTake: (course: Course) => void;
}) {
    return (
        <tr className="border-b">
            <td className="p-2">{course.code}</td>
            <td className="p-2">{course.name}</td>
            <td className="p-2">{course.credits}</td>
            <td className="p-2">
                {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
            </td>
            <td className="p-2">
                {course.enrolled}/{MAX_SEATS}
            </td>
            <td className="p-2">
                {course.enrolled >= MAX_SEATS ? (
                    <span className="text-red-600">FULL</span>
                ) : (
                    <span className="text-green-700">{MAX_SEATS - course.enrolled} seats left</span>
                )}
            </td>
            <td className="p-2">
                <button onClick={() => onTake(course)}
                    className="rounded bg-blue-700 px-3 py-1 text-white">Take</button>
            </td>
        </tr>
    );
}

function RegisteredList({ registered, totalCredits, onDrop, }: {
    registered: Course[];
    totalCredits: number;
    onDrop: (course: Course) => void;
}) {
    return (
        <div className="rounded border bg-white p-3">
            <h2 className="mb-3 text-xl font-semibold">Registered Courses</h2>
            {registered.length === 0 && (
                <p>No courses registered yet.</p>)}
            {registered.map((c) => (
                <div key={c.code} className="my-2 rounded border p-2">
                    <h3 className="font-semibold">{c.code}</h3>
                    <p>{c.name} ({c.credits} cr)</p>
                    <button onClick={() => onDrop(c)}
                        className="mt-1 rounded bg-red-600 px-3 py-1 text-white">Drop</button>
                </div>
            ))}

            <p className="mt-3 border-t pt-2 font-bold"> Total credits: {totalCredits}/{MAX_CREDITS} </p>
        </div>
    );
}

export default function RegisterPage() {

    const [courses, setCourses] = useState(initialCourses);
    const [registered, setRegistered] = useState<Course[]>([]);

    const [message, setMessage] = useState({
        text: "",
        success: false,
    });

    const totalCredits = registered.reduce(
        (sum, c) => sum + c.credits, 0
    );

    function takeCourse(course: Course) {

        if (registered.some((c) => c.code === course.code)) {
            setMessage({
                text: `You have already taken ${course.code}.`,
                success: false,
            });
            return;
        }

        const missing = course.prereq.find(
            (p) => !student.completed.includes(p)
        );

        if (missing) {
            setMessage({
                text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
                success: false,
            });
            return;
        }

        if (course.enrolled >= MAX_SEATS) {
            setMessage({
                text: `${course.code} is FULL (40/40).`,
                success: false,
            });
            return;
        }

        if (totalCredits + course.credits > MAX_CREDITS) {
            setMessage({
                text: `Cannot take ${course.code}. Credit limit is 17 (you have ${totalCredits} cr).`,
                success: false,
            });
            return;
        }

        setRegistered([...registered, course]);

        setCourses(
            courses.map((c) =>
                c.code === course.code
                    ? { ...c, enrolled: c.enrolled + 1 }
                    : c
            )
        );

        setMessage({
            text: `${course.code} registered successfully.`,
            success: true,
        });
    }

    function dropCourse(course: Course) {

        setRegistered(
            registered.filter((c) => c.code !== course.code)
        );

        setCourses(
            courses.map((c) =>
                c.code === course.code
                    ? { ...c, enrolled: c.enrolled - 1 }
                    : c
            )
        );

        setMessage({
            text: `${course.code} dropped successfully.`,
            success: true,
        });
    }

    return (
        <div>
            <h1 className="text-2xl font-bold">Course Registration</h1>

            {/* Student Information */}
            <div className="my-3 rounded border bg-white p-3">
                <p>Name: {student.name}</p>
                <p>ID: {student.id}</p>
                <p>Completed Courses: {student.completed.join(", ")}</p>
            </div>

            {/* Conditional Message */}
            {message.text && (
                <p className={`my-3 rounded border p-3 ${message.success
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                    }`}>
                    {message.text}
                </p>
            )}

            <div className="grid items-start gap-4 lg:grid-cols-[2.5fr_1fr]">

                {/* Offered Courses */}
                <div className="overflow-x-auto">
                    <table className="w-full border bg-white text-left text-sm">
                        <thead className="bg-blue-900 text-white">
                            <tr>
                                <th className="p-2">Code</th>
                                <th className="p-2">Course Name</th>
                                <th className="p-2">Credits</th>
                                <th className="p-2">Prerequisite</th>
                                <th className="p-2">Seats</th>
                                <th className="p-2">Status</th>
                                <th className="p-2">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {courses.map((c) => (
                                <CourseRow
                                    key={c.code}
                                    course={c}
                                    onTake={takeCourse}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Registered Courses */}
                <RegisteredList
                    registered={registered}
                    totalCredits={totalCredits}
                    onDrop={dropCourse}
                />

            </div>
        </div>
    );
}