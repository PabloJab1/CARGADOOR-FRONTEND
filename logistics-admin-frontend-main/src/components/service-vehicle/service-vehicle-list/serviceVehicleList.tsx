import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { serviceService } from "@/services/service/service.service";
import { serviceVehicleService } from "@/services/service-vehicle/service-vehicle.service";
import ServiceVehicleDataCard from "../service-vehicle-data-card/serviceVehicleDataCard";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import ServiceVehicleCreateModal from "../service-vehicle-create/ServiceVehicleCreateModal";
import { Button } from "@/components/ui/button";

const ServiceVehicleList: React.FC = () => {
  const [selectedServiceId, setSelectedServiceId] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: services = [], isLoading: servicesLoading } = useQuery({
    queryKey: ["get-service"],
    queryFn: async () => {
      const res = await serviceService.getServices();
      return res?.data || [];
    },
  });

  const { data: serviceVehicles = [], isLoading: vehiclesLoading, refetch } = useQuery({
    queryKey: ["serviceVehicles", selectedServiceId],
    queryFn: async () => {
      if (selectedServiceId === "all") {
        const response = await serviceVehicleService.getAll();
        return response.data;
      } else {
        const response = await serviceVehicleService.getByServiceId(selectedServiceId);
        return response.data;
      }
    },
    enabled: !servicesLoading,
  });

  const handleFilterChange = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    refetch();
  };

  const loading = servicesLoading || vehiclesLoading;

  return (
    <div>
      <div className="mb-4 flex justify-between items-end">
        <div>
          <label htmlFor="service-filter" className="block text-sm font-medium mb-2">
            Filter by Service
          </label>
          <Select value={selectedServiceId} onValueChange={handleFilterChange}>
            <SelectTrigger className="w-full max-w-sm">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {(services as any[]).map((service) => (
                <SelectItem key={service.uuid} value={service.uuid}>
                  {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="ml-4">
          Create Service Vehicle
        </Button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(serviceVehicles as any[]).map((serviceVehicle) => (
            <ServiceVehicleDataCard key={serviceVehicle.uuid} data={serviceVehicle} />
          ))}
        </div>
      )}

      <ServiceVehicleCreateModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          refetch();
        }}
      />
    </div>
  );
};

export default ServiceVehicleList;
