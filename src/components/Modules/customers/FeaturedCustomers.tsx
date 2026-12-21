import EmptyState from "@/components/UI/EmptyState";
import { featuredCustomers } from "@/content";
import Image from "next/image";

const FeaturedCustomers = () => {
  return (
    <div className="md:p-10 p-5">
      <h2
        className="text-4xl sm:text-5xl font-semibold mb-8 text-center"
        data-aos="fade-up"
      >
        Featured Customers
      </h2>

      {featuredCustomers.length === 0 ? (
        <EmptyState
          headingLevel="h3"
          title="Verified customer list coming soon"
          description="We only publish customer names, logos, and case studies with permission. Confirmed references will be added here once available — placeholder brands are not shown."
          action={{ label: "Talk to Our Team", href: "/contact/" }}
          secondaryAction={{ label: "Clients & Partners", href: "/clients/" }}
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {featuredCustomers.slice(0, 3).map((customer, index) => (
            <div
              key={index}
              className="p-6 rounded-xl shadow-2xl text-center transition-colors duration-300"
              data-aos="fade-up"
            >
              <Image
                src={customer.logo}
                alt={`${customer.name} logo`}
                width={64}
                height={64}
                className="mx-auto mb-4"
              />
              <p className="text-sm text-primary">{customer.name}</p>
              <p className="text-sm">{customer.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeaturedCustomers;
