import Link from 'next/link';
import { ArrowRightIcon } from '../ui';

interface BadgeCardProps {
  id: number;
  slug: string;
  image: string;
  title: string;
}

export function StoryCard({ slug, image, title }: BadgeCardProps) {
  return (
    <Link
      href={`/stories/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/5"
    >
      <div className="aspect-[16/10] overflow-hidden bg-gray-100">
        <img src={image} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-gray-900 group-hover:text-green-800">
          {title}
        </h3>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-green-700">
          Read More
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
