import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Toggle } from "@/components/ui/toggle";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { serviceVehicleService } from "@/services/service-vehicle/service-vehicle.service";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

export interface ServiceVehicleData {
  uuid: string;
  serviceId: string;
  vehicleId: string;
  service: {
    uuid: string;
    description: string;
    name: string;
    price: string | null;
    thumbnail: string;
    timestamps: {
      createdAt: string;
      updatedAt: string;
    };
  };
  vehicle: {
    uuid: string;
    description: string;
    name: string;
    price: string | null;
    thumbnail: string;
    timestamps: {
      createdAt: string;
      updatedAt: string;
    };
  };
  basePrice: string;
  pricePerKM: string;
  isActive: boolean;
  timestamps: {
    createdAt: string;
    updatedAt: string;
  };
}

interface Props {
  data: ServiceVehicleData;
}

const ServiceVehicleDataCard = ({ data }: Props) => {
  const [isActive, setIsActive] = useState(data.isActive);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({ basePrice: data.basePrice, pricePerKM: data.pricePerKM });
  const queryClient = useQueryClient();

  const toggleMutation = useMutation({
    mutationFn: async (newActive: boolean) => {
      await serviceVehicleService.patch(data.uuid, { isActive: newActive });
    },
    onSuccess: () => {
      toast.success("Service vehicle status updated", {
        duration: 1000,
        description: `The service vehicle is now ${isActive ? "active" : "inactive"}.`,
      });
      queryClient.invalidateQueries({ queryKey: ["serviceVehicles"] });
    },
    onError: () => {
      toast.error("Failed to update service vehicle status", { duration: 1000 });
      setIsActive((prev) => !prev); // Revert toggle state on error
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (updatedData: { basePrice: string; pricePerKM: string }) => {
      await serviceVehicleService.patch(data.uuid, updatedData);
    },
    onSuccess: () => {
      toast.success("Service vehicle updated", {
        duration: 1000,
        description: "The service vehicle details were successfully updated.",
      });
      queryClient.invalidateQueries({ queryKey: ["serviceVehicles"] });
      setIsModalOpen(false);
    },
    onError: () => {
      toast.error("Failed to update service vehicle", { duration: 1000 });
    },
  });

  const handleToggle = (newActive: boolean) => {
    setIsActive(newActive);
    toggleMutation.mutate(newActive);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(form);
  };

  return (
    <Card className="shadow-lg relative">
      <Button
        onClick={() => setIsModalOpen(true)}
        variant="outline"
        size="sm"
        className="absolute top-2 left-2"
      >
        Edit
      </Button>
      <CardHeader>
        <div className="flex items-center gap-4">
          <img
            src={data.service.thumbnail}
            alt={data.service.name}
            className="w-16 h-16 rounded object-cover"
          />
          <div>
            <CardTitle>
              {data.service.name} - {data.vehicle.name}
            </CardTitle>
            <CardDescription>{data.service.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardFooter className="flex flex-col gap-2">
        <div className="flex gap-2 items-center">
          <Badge variant="outline">Base Price: ₱{data.basePrice}</Badge>
          <Badge variant="outline">Per KM: ₱{data.pricePerKM}</Badge>
          <Badge variant={isActive ? "default" : "outline"}>
            {isActive ? "Active" : "Inactive"}
          </Badge>
          <Toggle
            aria-label={isActive ? "Deactivate" : "Activate"}
            pressed={isActive}
            onPressedChange={handleToggle}
            variant="outline"
            size="sm"
          >
            {isActive ? "On" : "Off"}
          </Toggle>
        </div>
        <div className="text-xs text-muted-foreground">
          Vehicle: {data.vehicle.description}
        </div>
      </CardFooter>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Service Vehicle</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block mb-1 font-medium">Base Price</label>
              <Input
                type="number"
                name="basePrice"
                value={form.basePrice}
                onChange={handleFormChange}
                className="w-full"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Price Per KM</label>
              <Input
                type="number"
                name="pricePerKM"
                value={form.pricePerKM}
                onChange={handleFormChange}
                className="w-full"
                required
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={updateMutation.status === "pending"}>
                {updateMutation.status === "pending" ? "Updating..." : "Update"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default ServiceVehicleDataCard;
