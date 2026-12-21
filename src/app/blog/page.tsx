import BlogCard from "@/components/UI/BlogCard";
import ContentSection from "@/components/UI/ContentSection";
import EmptyState from "@/components/UI/EmptyState";
import PageHeader from "@/components/UI/PageHeader";
import { getAllBlogPosts } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaInfoCircle } from "react-icons/fa";

export const metadata: Metadata = createMetadata({
  title: "Blog",
  description:
    "Practical notes on knitwear sourcing, fabric selection, sampling, and yarn options from our team.",
  path: "/blog/",
});

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const hasDemoPosts = posts.some((post) => post.isDemo);

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Blog"
        description="Practical notes on knitwear sourcing, fabric selection, sampling, and yarn options for apparel buyers."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <ContentSection
        title="Latest Articles"
        description="Browse our recent notes on fabric, production, and yarn selection."
      >
        {hasDemoPosts && (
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
                Sample content
              </p>
              <p className="mt-1 font-rubik text-sm leading-relaxed text-base-content/75">
                The articles on this page are editable demo posts included with
                the template. Replace them with your own content before
                publishing.
              </p>
            </div>
          </aside>
        )}

        {posts.length === 0 ? (
          <EmptyState
            title="No articles published yet"
            description="New articles will appear here once they are added."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </ContentSection>
    </>
  );
}
