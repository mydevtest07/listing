import Link from "next/link";
import PopularServiceCard from "@/src/components/home/PopularServiceCard";
import PopularServicesCarousel from "@/src/components/home/PopularServicesCarousel";
import Container from "@/src/components/layout/Container";
import { getPopularServices } from "@/src/lib/catalog";

export default async function PopularServices() {
  const services = await getPopularServices();

  return (
    <section className="w-full pt-8 pb-12 sm:pt-10" aria-labelledby="popular-services-heading">
      <Container>
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2
            id="popular-services-heading"
            className="text-2xl font-bold text-secondary sm:text-[28px]"
          >
            Popular Services Near You
          </h2>
          <Link
            href="/categories/local-services"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
          >
            View All
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <PopularServicesCarousel>
          {services.map((service) => (
            <PopularServiceCard key={service.id} service={service} />
          ))}
        </PopularServicesCarousel>
      </Container>
    </section>
  );
}
