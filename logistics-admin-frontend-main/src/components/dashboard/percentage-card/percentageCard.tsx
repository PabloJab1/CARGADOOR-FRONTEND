import { Card, CardContent } from "@/components/ui/card";
import { TrendingUpIcon } from "lucide-react";

export const PercentageCard = () => {
  return (
    <Card className="p-0">
      <CardContent className="px-2 py-1 flex items-center gap-1">
        <TrendingUpIcon className="text-white" size={14} />
        <h4 className="scroll-m-20 text-[12px] font-semibold tracking-tight">
          +20.0%
        </h4>
      </CardContent>
    </Card>
  );
};
