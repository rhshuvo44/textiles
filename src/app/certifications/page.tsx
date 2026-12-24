import ContentSection from "@/components/UI/ContentSection";
import EmptyState from "@/components/UI/EmptyState";
import PageHeader from "@/components/UI/PageHeader";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaCertificate } from "react-icons/fa";

export const metadata: Metadata = createMetadata({
  title: "Certifications",
  description:
    "Verified certification and compliance documents for our textile operations will be listed here once confirmed.",
  path: "/certifications/",
});

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Compliance"
        title="Certifications"
        description="Verified certification and compliance documents are published here once confirmed."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Certifications" },
        ]}
      />

      <ContentSection
        title="Verified Documents"
        description="Only current, verified documents that belong to the company are shown here. Placeholder or unrelated documents are never presented as certifications."
      >
        <EmptyState
          icon={<FaCertificate />}
          title="No certifications published yet"
          description="The site owner has not added verified certification documents yet. When confirmed documents are available, they will be listed on this page with their issuer and scope."
          action={{ label: "Contact Us", href: "/contact/" }}
          secondaryAction={{
            label: "View Quality Control",
            href: "/quality-control/",
          }}
        />
      </ContentSection>
    </>
  );
}
