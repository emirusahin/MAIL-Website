'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function Navitem({ label, id, link }) {
  const router = useRouter();
  const pathname = usePathname();
  const [tilt, setTilt] = useState(4);

  useEffect(() => {
    setTilt(Math.random() < 0.5 ? -4 : 4);
  }, []);

  const isProjects = id === "projects";
  const isTeam = id === "team";
  const isPartners = id === "partners";
  const isAbout = id === "about";

  const isActive =
    (isProjects && pathname.startsWith("/projects")) ||
    (isTeam && pathname.startsWith("/team")) ||
    (isAbout && pathname === "/");

  const handleClick = (event) => {
    event.currentTarget.blur();

    if (link) {
      window.location.href = link;
      return;
    }

    if (isProjects) {
      if (pathname === "/") {
        const el = document.getElementById("projects");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push("/#projects");
        }
      } else {
        router.push("/#projects");
      }
      return;
    }

    if (isTeam) {
      router.push("/team");
      return;
    }

    if (isPartners) {
      if (pathname === "/") {
        const el = document.getElementById("partners");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push("/#partners");
        }
      } else {
        router.push("/#partners");
      }
      return;
    }

    if (id === "#" || id === "about") {
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
      return;
    }

    router.push("/");
  };

  return (
    <li className="relative">
      <button
        type="button"
        onClick={handleClick}
        data-active={isActive ? "true" : undefined}
        style={{ '--nav-tilt': `${tilt}deg` }}
        className="cursor-pointer px-3 py-1.5 text-xl text-[#8c8b8c] transition-transform duration-300 hover:[transform:scale(1.1)_rotate(var(--nav-tilt))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black data-[active=true]:text-black motion-reduce:transition-none motion-reduce:hover:transform-none"
      >
        {label}
      </button>
    </li>
  );
}
