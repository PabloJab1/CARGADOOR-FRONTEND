import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { serviceService } from "@/services/service/service.service";
import { serviceVehicleService } from "@/services/service-vehicle/service-vehicle.service";
import { vehicleService } from "@/services/vehicle/vehicle.service";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface ServiceVehicleCreateModalProps {
  open: boolean;
  onClose: () => void;
}

const ServiceVehicleCreateModal: React.FC<ServiceVehicleCreateModalProps> = ({ open, onClose }) => {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    vehicleId: "",
    serviceId: "",
    basePrice: 0,
    pricePerKM: 0,
  });

  const { data: services = [] } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const response = await serviceService.getServices();
      return response.data;
    },
  });

  const { data: vehicles = [] } = useQuery({
    queryKey: ["vehicles"],
    queryFn: async () => {
      const response = await vehicleService.getVehicles();
      return response.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      return await serviceVehicleService.create(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["serviceVehicles"] });
      toast.success("Service vehicle created", {
        duration: 1000,
        description: "The service vehicle was successfully created.",
      });
      onClose();
    },
    onError: () => {
      toast.error("Failed to create service vehicle. Vehicle under this service might be already registered.", {
        duration: 1000,
      });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(form);
  };

  if (!open) return null;

  const isLoading = createMutation.status === "pending";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-lg w-full max-w-md p-6 relative">
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <h2 className="text-xl font-semibold mb-4">Create Service Vehicle</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 font-medium">Service</label>
            <Select value={form.serviceId} onValueChange={(value) => handleSelectChange("serviceId", value)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {(services as any[]).map((service) => (
                  <SelectItem key={service.uuid} value={service.uuid}>
                    {service.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Vehicle</label>
            <Select value={form.vehicleId} onValueChange={(value) => handleSelectChange("vehicleId", value)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a vehicle" />
              </SelectTrigger>
              <SelectContent>
                {(vehicles as any[]).map((vehicle) => (
                  <SelectItem key={vehicle.uuid} value={vehicle.uuid}>
                    {vehicle.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Base Price</label>
            <input
              type="number"
              name="basePrice"
              value={form.basePrice}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 bg-transparent dark:bg-zinc-800 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter base price"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Price Per KM</label>
            <input
              type="number"
              name="pricePerKM"
              value={form.pricePerKM}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 bg-transparent dark:bg-zinc-800 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter price per KM"
              required
            />
          </div>
          <Button type="submit" className="mt-2" disabled={isLoading}>
            {isLoading ? "Creating..." : "Create"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ServiceVehicleCreateModal;