import Link from "next/link";
import Breadcrumbs from "@/src/components/catalog/Breadcrumbs";
import Container from "@/src/components/layout/Container";

export default function AboutPageView() {
  return (
    <div className="w-full bg-white pb-16 sm:pb-20">
      <Container className="pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About Us" },
          ]}
        />

        <article className="mx-auto mt-10 max-w-3xl">
          <section>
            <p className="text-sm font-medium text-primary">About Us</p>
            <h1 className="mt-2 text-[28px] font-bold leading-tight text-secondary sm:text-[34px]">
              Helping You Find What You Need, Simply.
            </h1>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-secondary/70 sm:text-base sm:leading-8">
              <p>
                We’re building a simple and reliable platform to help people discover businesses,
                services, places, and useful information across{" "}
                <span className="font-medium text-secondary">Chandigarh</span>.
              </p>
              <p>
                From hospitals and banks to restaurants, cabs, schools, events, and everyday
                services, we bring useful information together in one easy-to-use place.
              </p>
              <p>
                Our goal is simple —{" "}
                <span className="font-medium text-secondary">
                  make finding the right information easier, faster, and more convenient.
                </span>
              </p>
            </div>
          </section>

          <hr className="my-10 border-secondary/10" />

          <section>
            <p className="text-sm font-medium text-primary">Our Mission</p>
            <h2 className="mt-2 text-[24px] font-bold leading-tight text-secondary sm:text-[28px]">
              Making Discovery Simple.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-secondary/70 sm:text-base sm:leading-8">
              <p>
                Our mission is to make it easier for people to find and explore the information they
                need.
              </p>
              <p>
                We believe people should be able to discover their options, understand them quickly,
                and make better decisions without searching across multiple websites.
              </p>
              <p>
                We’re starting with{" "}
                <span className="font-medium text-secondary">Chandigarh</span>, with a vision to
                gradually bring the same experience to more cities and regions.
              </p>
            </div>
          </section>

          <div className="mt-10">
            <Link
              href="/categories"
              className="inline-flex h-11 items-center justify-center rounded-[10px] bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Explore Categories
            </Link>
          </div>
        </article>
      </Container>
    </div>
  );
}
