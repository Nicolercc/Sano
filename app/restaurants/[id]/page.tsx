import { notFound } from "next/navigation";
import RestaurantProfile from "@/components/RestaurantProfile";
import { getRestaurantProfileRecord, restaurants } from "@/lib/server/restaurants";

type RestaurantPageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return restaurants.map((restaurant) => ({ id: restaurant.id }));
}

export const dynamicParams = true;

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const record = await getRestaurantProfileRecord(params.id);

  if (!record) {
    notFound();
  }

  return <RestaurantProfile restaurant={record.restaurant} source={record.source} />;
}
