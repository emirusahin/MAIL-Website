"use client";
import '../../styles/globals.css';
import Link from 'next/link';
import Image from 'next/image';
import { convertTitleToSlug } from '../../components/helpers';

export default function ProjectItem({ title, date, image, clickable, index, muted = false, showStatus = true }) {
    const link = `/projects/${convertTitleToSlug(title)}`;
    const status = date || 'In Progress';
    const statusDot = {
        'In Progress': 'bg-blue-600',
        'Published': 'bg-green-600',
        'Archived': 'bg-slate-400',
    }[status] || 'bg-slate-400';

    const card = (
        <>
            <div className="relative min-h-0 flex-1 overflow-hidden">
                <Image
                    src={image}
                    alt={`Image of ${title}, a McGill AI Lab project`}
                    className={`object-cover transition duration-500 ease-out group-hover:scale-110 ${
                        muted
                            ? 'grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-focus-visible:grayscale-0 group-focus-visible:brightness-100'
                            : ''
                    }`}
                    fill={true}
                    priority={index < 9}
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30" />
            </div>
            <div className="flex flex-col gap-1 border-t border-black/5 px-4 py-3">
                <h3 className="text-lg font-semibold leading-snug text-gray-900 line-clamp-2">{title || 'Untitled'}</h3>
                {showStatus && (
                    <p className="flex items-center gap-2 text-sm font-medium text-gray-600 line-clamp-1">
                        <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${statusDot}`} />
                        {status}
                    </p>
                )}
            </div>
        </>
    );

    const frame = `group relative flex h-[24rem] w-full flex-col overflow-hidden rounded-md bg-white shadow-md transition duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
        clickable
            ? 'hover:z-10 hover:-translate-y-3 hover:scale-[1.035] hover:shadow-[0_22px_44px_rgba(0,0,0,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100'
            : 'opacity-75'
    }`;

    if (!clickable) {
        return <div className={frame}>{card}</div>;
    }

    return (
        <Link href={link} aria-label={`View project: ${title}`} className={frame}>
            {card}
        </Link>
    );
}
