import AddListingDetails from "@/src/components/listings/AddListingDetails";

type AddListingDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata = {
  title: "Complete Your Listing Details | iinfind",
};

export default async function AddListingDetailsPage({
  params,
}: AddListingDetailsPageProps) {
  const { id } = await params;
  return <AddListingDetails listingId={id} />;
}
