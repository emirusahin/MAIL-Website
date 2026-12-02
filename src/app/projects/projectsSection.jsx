import ProjectGrid from "./projectGrid";
import AnimateOnViewWrapper from "@/components/animateOnViewWrapper";
import 'animate.css';

export default function ProjectsSection() {
    return (
        <section className="px-8 py-8 sm:px-12 lg:px-16 xl:px-20">
            <AnimateOnViewWrapper>
                <h1 className="pb-6 font-Inter text-black text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl 2xl:text-7xl tracking-tight">
                    Projects
                </h1>
            </AnimateOnViewWrapper>

            <AnimateOnViewWrapper>
                <ProjectGrid />
            </AnimateOnViewWrapper>
        </section>
    );
}