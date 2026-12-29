"use client";

import { useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import { education } from "@/data/portfolio";
import type { Education as School } from "@/types/portfolio";

function CourseGroup({ title, courses }: { title: string; courses: string[] }) {
    return (
        <section className="mt-6">
            <h4 className="mb-2 text-sm font-semibold text-lavender">
                {title}
            </h4>
            <ul className="divide-y divide-surface text-sm text-text">
                {courses.map((course) => (
                    <li key={course} className="py-2">
                        {course}
                    </li>
                ))}
            </ul>
        </section>
    );
}

function SchoolCard({ school }: { school: School }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const { coursework, foundationalCourses = [] } = school;
    const expandable = foundationalCourses.length > 0;
    const titleId = `${school.id}-courses-title`;

    return (
        <div className="relative flex flex-col gap-2 rounded-lg border border-surface bg-base p-6 transition-colors hover:border-overlay">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-text">{school.school}</h3>
                {expandable && (
                    <button
                        ref={trigger}
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => dialog.current?.showModal()}
                        className="flex cursor-pointer items-center gap-1.5 text-sm text-lavender transition-colors after:absolute after:inset-0 after:rounded-lg hover:text-text focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-mauve"
                    >
                        View all{" "}
                        {coursework.length + foundationalCourses.length} courses
                        <ArrowRight size={15} aria-hidden="true" />
                    </button>
                )}
            </div>
            {school.degree && (
                <p className="text-sm text-mauve">{school.degree}</p>
            )}
            {coursework.length > 0 && (
                <div className="mt-2">
                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-subtext">
                        Coursework
                    </p>
                    <ul className="flex flex-wrap gap-2">
                        {coursework.map((course) => (
                            <li
                                key={course}
                                className="rounded-full bg-surface px-3 py-1 text-xs text-subtext"
                            >
                                {course}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {expandable && (
                <dialog
                    ref={dialog}
                    aria-labelledby={titleId}
                    onClose={() =>
                        trigger.current?.focus({ preventScroll: true })
                    }
                    onClick={(event) => {
                        if (event.target === event.currentTarget)
                            event.currentTarget.close();
                    }}
                    className="[html:has(&:open)]:overflow-hidden m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-xl border border-surface bg-base text-text shadow-xl backdrop:bg-black/60"
                >
                    <div className="p-5 sm:p-7">
                        <div className="flex items-start justify-between gap-3">
                            <h3 id={titleId} className="text-lg font-semibold">
                                {school.school}
                            </h3>
                            <button
                                type="button"
                                aria-label="Close"
                                onClick={() => dialog.current?.close()}
                                className="-mr-2 -mt-2 grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-subtext hover:bg-surface hover:text-text focus-visible:outline-mauve"
                            >
                                <X size={18} aria-hidden="true" />
                            </button>
                        </div>
                        <p className="text-sm text-mauve">{school.degree}</p>
                        <p className="mt-1 text-sm text-subtext">
                            {school.location}
                        </p>
                        <CourseGroup
                            title="Upper-Level Computer Science"
                            courses={coursework}
                        />
                        <CourseGroup
                            title="Foundational Computer Science"
                            courses={foundationalCourses}
                        />
                    </div>
                </dialog>
            )}
        </div>
    );
}

export function Education() {
    return (
        <section id="education" className="py-20">
            <h2 className="mb-10 font-mono text-lg font-semibold text-text">
                Education
            </h2>
            <div className="space-y-6">
                {education.map((school) => (
                    <SchoolCard key={school.id} school={school} />
                ))}
            </div>
        </section>
    );
}
