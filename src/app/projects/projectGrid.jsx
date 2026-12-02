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
                className="flex flex-wrap items-center gap-x-5 gap-y-2"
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

            <div className="mt-6 w-full">
                {projects.length === 0 ? (
                    <p className="py-8 font-Inter text-black/60">No projects in this group.</p>
                ) : (
                    <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {projects.map((project, idx) => (
                            <ProjectItem
                                key={project.title.replace(/\s+/g, "-").toLowerCase()}
                                title={project.title}
                                date={project.date}
                                image={project.image}
                                clickable={project.clickable}
                                index={idx}
                                muted={filter === "All" && project.date === "Archived"}
                                showStatus={filter === "All"}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
