import { vehicleService } from "@/services/vehicle/vehicle.service";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import VehicleCard from "@/components/vehicle/vehicle-card/vehicleCard";
import VehiclePatchModal from "@/components/vehicle/vehicle-cards/vehiclePatchModal";
import { useState } from "react";
import VehicleModal from "@/components/vehicle/vehicle-modal/vehicleModal";

const VehicleCards = () => {
  const { data, isError, isLoading, refetch } = useQuery({
    queryKey: ["get-vehicle"],
    queryFn: async () => {
      const res = await vehicleService.getVehicles();
      return res?.data || [];
    },
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [patchModalOpen, setPatchModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<any | null>(null);

  if (isLoading) {
    return <div>Loading vehicles...</div>;
  }

  if (isError) {
    return <div className="text-red-500">Failed to load vehicles.</div>;
  }

  return (
    <div>
      <div className="flex items-center mb-6 gap-4">
        <Button onClick={() => setModalOpen(true)}>
          + Add New Vehicle
        </Button>
      </div>
      {(!data || data.length === 0) ? (
        <div>No vehicles found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
          {data.map((vehicle: any) => (
            <div key={vehicle.uuid} className="relative h-full">
              <VehicleCard
                name={vehicle.name}
                description={vehicle.description}
                thumbnail={vehicle.thumbnail}
                footerTitle={vehicle.price ? `₱${vehicle.price}` : undefined}
                footerDescription={vehicle.timestamps?.createdAt ? `Added: ${new Date(vehicle.timestamps.createdAt).toLocaleDateString()}` : undefined}
              />
              <Button
                size="sm"
                variant="outline"
                className="absolute top-2 right-2 z-10"
                onClick={() => {
                  setSelectedVehicle(vehicle);
                  setPatchModalOpen(true);
                }}
              >
                Edit
              </Button>
            </div>
          ))}
        </div>
      )}
      <VehicleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={() => refetch()}
      />
      {patchModalOpen && selectedVehicle && (
        <VehiclePatchModal
          open={patchModalOpen}
          onClose={() => setPatchModalOpen(false)}
          vehicle={selectedVehicle}
          onPatched={() => refetch()}
        />
      )}
    </div>
  );
};

export default VehicleCards;