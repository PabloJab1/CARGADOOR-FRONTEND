// ...existing code...
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CommonCardProps {
  cardDescription: string;
  cardTitle: string;
  badgeDescription: string;
  badgeIcon?: React.ReactNode;
  footerTitle: string;
  footerDescription: string;
  isLoading?: boolean; // added loading prop
  count?: number; // optional: how many cards to render while loading
}

const CommonCard = ({
  cardDescription,
  cardTitle,
  badgeDescription,
  badgeIcon,
  footerTitle,
  footerDescription,
}: CommonCardProps) => {
  return (
        <div className="flex-1 max-w-[350px]">
          <Card className="@container/card">
            <CardHeader>
                  <CardDescription>{cardDescription}</CardDescription>
                  <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                    {cardTitle}
                  </CardTitle>
                  <CardAction>
                    <Badge variant="outline">
                      {badgeIcon}
                      {badgeDescription}
                    </Badge>
                  </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium">
                  {footerTitle}
                </div>
                <div className="text-muted-foreground">{footerDescription}</div>
            </CardFooter>
          </Card>
        </div>
  );
};

export default CommonCard;