"use client";

import { useState } from "react";
import ProjectItem from "./projectItem";
import projectsData from "../../data/projectsData.json";

const FILTERS = ["All", "In Progress", "Published", "Archived"];

export default function ProjectGrid() {
    const [filter, setFilter] = useState("All");
    const projects = filter === "All"
        ? projectsData
        : projectsData.filter((project) => project.date === filter);

    return (
        <>
            <div
                className="flex flex-wrap items-center gap-x-5 gap-y-2 pl-8"
                role="group"
                aria-label="Filter projects"
            >
                {FILTERS.map((name) => {
                    const selected = filter === name;
                    return (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setFilter(name)}
                            className={`font-Inter text-base sm:text-lg text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                                selected ? "underline underline-offset-8" : "opacity-40 hover:opacity-100"
                            }`}
                        >
                            {name}
                        </button>
                    );
                })}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
                {projects.length === 0 ? (
                    <p className="pl-4 py-8 font-Inter text-black/60">No projects in this group.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-2">
                        {projects.map((project, idx) => (
                            <div
                                key={project.title.replace(/\s+/g, "-").toLowerCase()}
                                className="col-span-1"
                            >
                                <div className="bg-transparent rounded-lg overflow-hidden transition p-2 h-full flex flex-col">
                                    <div className="flex-1 flex flex-col justify-between text-sm sm:text-base">
                                        <ProjectItem
                                            title={project.title}
                                            date={project.date}
                                            image={project.image}
                                            clickable={project.clickable}
                                            index={idx}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
