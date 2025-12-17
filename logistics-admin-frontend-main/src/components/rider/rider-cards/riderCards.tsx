import CommonCard from "@/components/common/card/commonCard";
import { riderService } from "@/services/rider/rider.service";
import { useQuery } from "@tanstack/react-query";
import { TrendingUpIcon } from "lucide-react";

type CountsResponse = {
  total: number;
  active: number;
  inactive: number;
  suspended: number;
};

const RiderCards = () => {
  const { data, isError } = useQuery<CountsResponse>({
    queryKey: ["get-rider-counts"],
    queryFn: async () => {
      const [totalRes, activeRes, inactiveRes, suspendedRes] = await Promise.all([
        riderService.getRiderTotalCount({}),
        riderService.getRiderTotalCount({ riderRegistrationStatus: "approved" }),
        riderService.getRiderTotalCount({ riderRegistrationStatus: "pending" }),
        riderService.getRiderTotalCount({ riderRegistrationStatus: "declined" }),
      ]);

      return {
        total: totalRes?.data ?? 0,
        active: activeRes?.data ?? 0,
        inactive: inactiveRes?.data ?? 0,
        suspended: suspendedRes?.data ?? 0,
      };
    },
  });

  const cards = [
    {
      title: "Total Riders",
      value: data?.total ?? "0",
      badge: "all",
      footerTitle: "Total",
      footerDescription: "Total number of riders",
    },
    {
      title: "Active Riders",
      value: data?.active ?? "0",
      badge: "active",
      footerTitle: "Approved riders",
      footerDescription: "Riders currently active",
    },
    {
      title: "Pending Riders",
      value: data?.inactive ?? "0",
      badge: "pending",
      footerTitle: "Waiting for approval riders",
      footerDescription: "Riders not active",
    },
    {
      title: "Suspended Riders",
      value: data?.suspended ?? "0",
      badge: "suspended",
      footerTitle: "Suspended",
      footerDescription: "Declined riders",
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

export default RiderCards;
