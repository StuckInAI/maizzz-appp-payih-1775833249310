import Navbar from '@/components/Navbar';
import ReserveTable from '@/components/ReserveTable';

export default function ReservePage({ params }: { params: { id: string } }) {
  return (
    <main>
      <Navbar />
      <ReserveTable restaurantId={params.id} />
    </main>
  );
}
