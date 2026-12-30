import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { findVehicleById } from "@/lib/vehicleCatalog";
import { VehicleDetailStudio } from "@/components/showroom/VehicleDetailStudio";

export const Route = createFileRoute("/vehicle/$vehicleId")({
  component: VehicleDetailPage,
  head: ({ params }) => {
    const vehicle = findVehicleById(params.vehicleId);
    const title = vehicle
      ? `${vehicle.year} ${vehicle.maker} ${vehicle.displayModel} — Vantage Classics`
      : "Vehicle Not Found — Vantage Classics";
    const description =
      vehicle?.description ?? "Explore the Vantage Classics private automotive collection.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
});

function VehicleDetailPage() {
  const { vehicleId } = Route.useParams();
  const vehicle = findVehicleById(vehicleId);

  if (!vehicle) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0a0b0e] px-6 text-center text-[#f5f3ee]">
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#c6a77a]">Vantage Classics</p>
        <h1 className="mt-3 font-serif text-4xl font-normal">Vehicle Not Found</h1>
        <p className="mt-3 max-w-md text-sm text-[#9a9ca4]">
          The requested chassis could not be located in the current archive.
        </p>
        <Link
          to="/"
          hash="complete-archive"
          className="mt-7 inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-white/20 px-6 py-2 text-[10px] uppercase tracking-[0.24em] text-[#f5f3ee] transition-colors hover:border-[#c6a77a] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Collection</span>
        </Link>
      </main>
    );
  }

  return <VehicleDetailStudio vehicle={vehicle} />;
}
