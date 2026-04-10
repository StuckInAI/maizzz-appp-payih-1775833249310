import Navbar from '@/components/Navbar';
import RestaurantDetail from '@/components/RestaurantDetail';

export default function RestaurantPage({ params }: { params: { id: string } }) {
  return (
    <main>
      <Navbar />
      <RestaurantDetail restaurantId={params.id} />
    </main>
  );
}
