import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

type RiderLike = {
  uuid: string;
  user?: { firstName?: string; middleName?: string | null; lastName?: string; email?: string; number?: string; isVerified?: boolean };
  attachments?: string[];
  riderRegistrationStatus?: string;
  timestamps?: { createdAt?: string };
};

export default function RiderModal({
  open,
  onOpenChange,
  rider,
  onApprove,
  approving,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rider: RiderLike | null;
  onApprove: () => Promise<void> | void;
  approving?: boolean;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Rider details</SheetTitle>
          <SheetDescription>
            {rider ? `${rider.user?.firstName ?? ""} ${rider.user?.lastName ?? ""}` : ""}
          </SheetDescription>
        </SheetHeader>

  <div className="px-4 space-y-4 overflow-y-auto overflow-x-hidden">
          {!rider ? (
            <div className="py-6">
              <Skeleton className="h-4 w-48 mb-2" />
              <Skeleton className="h-4 w-64" />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm text-muted-foreground">Full name</h4>
                  <div className="font-medium wrap-break-word">{rider.user?.firstName} {rider.user?.middleName ?? ""} {rider.user?.lastName}</div>
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground">Email</h4>
                  <div className="font-medium wrap-break-word whitespace-normal">{rider.user?.email}</div>
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground">Phone</h4>
                  <div className="font-medium wrap-break-word">{rider.user?.number}</div>
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground">Verification</h4>
                  <div className="font-medium">{rider.user?.isVerified ? "Verified" : "Unverified"}</div>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-muted-foreground">Registration status</h4>
                <div className="mt-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-muted text-xs font-medium capitalize">{rider.riderRegistrationStatus}</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-muted-foreground">Attachments</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(rider.attachments ?? []).map((a, i) => (
                    <a key={i} href={a} target="_blank" rel="noreferrer" className="inline-block w-28 h-20 overflow-hidden rounded-md bg-muted">
                      {a?.startsWith("http") ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={a} alt={`attachment-${i}`} className="w-full h-full object-cover" />
                      ) : (
                        <span title={a} className="text-xs px-1 block max-w-full wrap-break-word truncate">{a}</span>
                      )}
                    </a>
                  ))}
                  {!(rider.attachments && rider.attachments.length) && <div className="text-sm text-muted-foreground">No attachments</div>}
                </div>
              </div>
            </div>
          )}
        </div>

        <SheetFooter>
          <div className="flex items-center justify-end gap-2">
            {rider?.riderRegistrationStatus === "pending" && (
              <Button variant="default" onClick={onApprove} disabled={approving}>
                {approving ? "Approving..." : "Approve"}
              </Button>
            )}
            <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
