import Link from "next/link";
import Container from "@/src/components/layout/Container";
import { getListingHref } from "@/src/lib/catalog";
import { LISTINGS } from "@/src/data/catalog";

type DonatePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DonatePage({ params }: DonatePageProps) {
  const { slug } = await params;
  const listing = LISTINGS.find((item) => item.slug === slug);
  const backHref = listing
    ? getListingHref(listing)
    : "/categories/religious-places";

  return (
    <section className="w-full py-16">
      <Container className="max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-secondary">Support this place</h1>
        <p className="mt-4 text-secondary/70">
          Online donations will be connected later. Thank you for your interest in seva and community support.
        </p>
        <Link
          href={backHref}
          className="mt-8 inline-flex h-11 items-center justify-center rounded-[10px] bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-hover"
        >
          Back to details
        </Link>
      </Container>
    </section>
  );
}
