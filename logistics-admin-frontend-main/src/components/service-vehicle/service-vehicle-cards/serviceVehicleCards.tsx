import CommonCard from "@/components/common/card/commonCard";
import { bookingService } from "@/services/booking/booking.service";
import { serviceVehicleService } from "@/services/service-vehicle/service-vehicle.service";
import { serviceService } from "@/services/service/service.service";
import { vehicleService } from "@/services/vehicle/vehicle.service";
import { useQuery } from "@tanstack/react-query";
import { TrendingUpIcon } from "lucide-react";



const ServiceVehicleCards = () => {
  const { data, isError } = useQuery<any>({
    queryKey: ["get-rider-counts"],
    queryFn: async () => {
      const [total, serviceCount, vehicleCount, bookingCount] = await Promise.all([
        serviceVehicleService.getServiceVehicleCount(),
        serviceService.getServiceCount(),
        vehicleService.getVehicleCount(),
        bookingService.getBookingCount()
      ]);

      return {
        total: total?.data?.total || 0,
        serviceCount: serviceCount?.data?.total || 0,
        vehicleCount: vehicleCount?.data?.total || 0,
        bookingCount: bookingCount?.data?.total || 0
      };
    },
  });

  const cards = [
    {
      title: "Total Service Vehicles",
      value: data?.total ?? "0",
      badge: "all",
      footerTitle: "Total",
      footerDescription: "Total number of service vehicles",
    },
    {
      title: "Total Services",
      value: data?.serviceCount ?? "0",
      badge: "service",
      footerTitle: "Service Count",
      footerDescription: "Number of services offered",
    },
    {
      title: "Total Vehicles",
      value: data?.vehicleCount ?? "0",
      badge: "vehicles",
      footerTitle: "Vehicle Count",
      footerDescription: "Number of vehicle options",
    },
    {
      title: "Total Bookings",
      value: data?.bookingCount ?? "0",
      badge: "bookings",
      footerTitle: "Booking Count",
      footerDescription: "Number of bookings",
    },
  ];

  if (isError) {
    return <div className="text-red-500">Failed to load rider counts.</div>;
  }

  return (
    <div className="flex gap-4 flex-wrap">
      {cards.map((c) => (
        <CommonCard
          key={c.title}
          cardTitle={String(c.value)}
          cardDescription=""
          badgeDescription={c.badge}
          badgeIcon={<TrendingUpIcon/>}
          footerTitle={c.footerTitle}
          footerDescription={c.footerDescription}
        />
      ))}
    </div>
  );
};

export default ServiceVehicleCards;
