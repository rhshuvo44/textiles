import BlogCard from "@/components/UI/BlogCard";
import ContentSection from "@/components/UI/ContentSection";
import PageHeader from "@/components/UI/PageHeader";
import { blogPosts } from "@/content";
import {
  formatBlogDate,
  getBlogPostBySlug,
  getRelatedPosts,
} from "@/lib/content";
import JsonLd from "@/components/seo/JsonLd";
import { articleJsonLd, createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaInfoCircle } from "react-icons/fa";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}/`,
    type: "article",
    article: {
      publishedTime: post.publishedAt,
      authors: [post.author],
      section: post.category,
    },
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <PageHeader
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog/" },
          { label: post.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-rubik text-sm text-base-content/75">
          <span>{post.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.publishedAt}>
            {formatBlogDate(post.publishedAt)}
          </time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
          {post.isDemo && (
            <span className="rounded-full border border-warning px-2 py-0.5 font-montserrat text-xs font-semibold uppercase tracking-wide text-warning">
              Sample content
            </span>
          )}
        </div>
      </PageHeader>

      <ContentSection>
        <article className="mx-auto max-w-3xl">
          {post.isDemo && (
            <aside
              aria-label="Sample content notice"
              className="mb-8 flex flex-col gap-3 rounded-2xl border border-warning bg-base-100 p-5 sm:flex-row sm:items-start sm:gap-4"
            >
              <FaInfoCircle
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-xl text-warning"
              />
              <div>
                <p className="font-montserrat text-sm font-semibold text-base-content">
                  Sample article
                </p>
                <p className="mt-1 font-rubik text-sm leading-relaxed text-base-content/75">
                  This post is editable demo content included with the template.
                  Replace it with your own article before publishing.
                </p>
              </div>
            </aside>
          )}

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-base-200">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <div className="mt-8">
            {post.content.map((block, index) => {
              if (block.type === "heading") {
                return (
                  <h2
                    key={index}
                    className="mt-8 font-playfair text-2xl font-bold text-base-content first:mt-0"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "list") {
                return (
                  <ul
                    key={index}
                    className="mt-4 list-disc space-y-2 pl-5 font-rubik text-base leading-relaxed text-base-content/80"
                  >
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }

              return (
                <p
                  key={index}
                  className="mt-4 font-rubik text-base leading-relaxed text-base-content/80"
                >
                  {block.text}
                </p>
              );
            })}
          </div>

          <div className="mt-10 border-t border-base-300 pt-6">
            <Link
              href="/blog/"
              className="font-rubik text-sm font-medium text-base-content/75 underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              ← Back to all articles
            </Link>
          </div>
        </article>
      </ContentSection>

      {relatedPosts.length > 0 && (
        <ContentSection
          tone="muted"
          title="Related Articles"
          description="More notes on knitwear sourcing and production."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {relatedPosts.map((related) => (
              <BlogCard key={related.slug} post={related} />
            ))}
          </div>
        </ContentSection>
      )}
    </>
  );
}
