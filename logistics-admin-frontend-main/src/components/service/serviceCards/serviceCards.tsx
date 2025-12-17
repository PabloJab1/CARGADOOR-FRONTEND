import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import CommonCardAlpha from "@/components/common/card/commonCardAlpha";
import { serviceService } from "@/services/service/service.service";
import { useState } from "react";
import ServiceModal from "../serviceModal/serviceModal";
import ServicePatchModal from "../serviceModal/servicePatchModal";

const ServiceCards = () => {
  const { data, isError, isLoading, refetch } = useQuery({
    queryKey: ["get-service"],
    queryFn: async () => {
      const res = await serviceService.getServices();
      return res?.data || [];
    },
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [patchModalOpen, setPatchModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<any | null>(null);

  if (isLoading) {
    return <div>Loading services...</div>;
  }

  if (isError) {
    return <div className="text-red-500">Failed to load services.</div>;
  }

  return (
    <div>
      <div className="flex items-center mb-6 gap-4">
        <Button onClick={() => setModalOpen(true)}>+ Add New Service</Button>
      </div>
      {(!data || data.length === 0) ? (
        <div>No services found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
          {data.map((service: any) => (
            <div key={service.uuid} className="relative h-full">
              <CommonCardAlpha
                name={service.name}
                description={service.description}
                thumbnail={service.thumbnail}
                footerTitle={service.price ? `₱${service.price}` : undefined}
                footerDescription={service.timestamps?.createdAt ? `Added: ${new Date(service.timestamps.createdAt).toLocaleDateString()}` : undefined}
              />
              <Button
                size="sm"
                variant="outline"
                className="absolute top-2 right-2 z-10"
                onClick={() => {
                  setSelectedService(service);
                  setPatchModalOpen(true);
                }}
              >
                Edit
              </Button>
            </div>
          ))}
        </div>
      )}
      <ServiceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={() => refetch()}
      />
      {patchModalOpen && selectedService && (
        <ServicePatchModal
          open={patchModalOpen}
          onClose={() => setPatchModalOpen(false)}
          service={selectedService}
          onPatched={() => refetch()}
        />
      )}
    </div>
  );
};

export default ServiceCards;