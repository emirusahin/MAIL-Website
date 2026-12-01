import ProjectGrid from "./projectGrid";
import AnimateOnViewWrapper from "@/components/animateOnViewWrapper";
import 'animate.css';

export default function ProjectsSection() {
    return (
        <section className="py-8">
            <AnimateOnViewWrapper>
                {/* Title aligned like Our Partners */}
                <h1 className="pb-6 pl-8 font-Inter text-black text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl 2xl:text-7xl tracking-tight">
                    Projects
                </h1>
            </AnimateOnViewWrapper>

            <AnimateOnViewWrapper>
                <ProjectGrid />
            </AnimateOnViewWrapper>
        </section>
    );
}