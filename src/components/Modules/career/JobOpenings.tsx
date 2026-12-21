import EmptyState from "@/components/UI/EmptyState";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import Card from "@/components/UI/Card";
import SectionHeader from "@/components/UI/SectionHeader";
import { jobs } from "@/content";
import { FaArrowRight } from "react-icons/fa";

const JobOpenings = () => {
  return (
    <section
      className="scroll-mt-24 px-4 md:px-10 py-10 bg-base-100 text-base-content"
      id="job-openings"
    >
      <SectionHeader
        title="Current Job Openings"
        subtitle="Join our team and make an impact"
      />

      {jobs.length === 0 ? (
        <EmptyState
          headingLevel="h3"
          title="No open roles at the moment"
          description="We are not advertising any vacancies right now. If you would like to be considered for future opportunities, send us a message through our contact page and choose the Careers subject."
          action={{ label: "Contact Our Team", href: "/contact/" }}
        />
      ) : (
        <div className="grid gap-6">
          {jobs.map((job, idx) => (
            <Card
              key={idx}
              className="shadow-md rounded-lg"
              data-aos="fade-up"
              data-aos-delay={`${idx * 100}`}
            >
              <div className="card-body flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <h3 className="card-title text-lg md:text-xl">
                    {job.title}
                  </h3>
                  <p className="text-base-content/70">
                    {job.department} • {job.location}
                  </p>
                  <p className="text-sm text-base-content/70 mt-1">
                    Deadline:{" "}
                    <time dateTime={job.deadline}>{job.deadline}</time>
                  </p>
                </div>
                <PolymorphicButton
                  href="/contact/"
                  text="Apply Now"
                  ariaLabel={`Apply for ${job.title} through our contact page`}
                  variant="solid"
                  color="primary"
                  icon={FaArrowRight}
                />
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};

export default JobOpenings;
