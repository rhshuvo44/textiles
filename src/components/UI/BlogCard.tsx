import type { BlogPost } from "@/types";
import { formatBlogDate } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

type BlogCardProps = {
  post: BlogPost;
  headingLevel?: "h2" | "h3";
  className?: string;
};

/**
 * Reusable article card for the blog index and related-post grids.
 */
export default function BlogCard({
  post,
  headingLevel = "h3",
  className = "",
}: BlogCardProps) {
  const Heading = headingLevel;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-within:ring-2 focus-within:ring-primary-strong focus-within:ring-offset-2 ${className}`}
    >
      <div className="relative h-52 w-full overflow-hidden bg-base-200">
        <Image
          src={post.image}
          alt={post.imageAlt}
          width={640}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2 font-montserrat text-xs font-semibold uppercase tracking-wider text-primary">
          <span>{post.category}</span>
          {post.isDemo && (
            <span className="rounded-full bg-base-200 px-2 py-0.5 text-[0.65rem] uppercase tracking-wide text-base-content/70">
              Sample content
            </span>
          )}
        </div>
        <Heading className="font-playfair text-xl font-bold leading-snug text-base-content">
          <Link
            href={`/blog/${post.slug}/`}
            className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-primary"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 font-rubik text-sm leading-relaxed text-base-content/75">
          {post.excerpt}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-rubik text-xs text-base-content/65">
          <span>
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt)}
            </time>{" "}
            · {post.readingTime}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1 font-semibold text-primary"
          >
            Read article <FaArrowRight />
          </span>
        </div>
      </div>
    </article>
  );
}
