import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Check, X, Info } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import RiderModal from "@/components/rider/rider-modal/riderModal";
import { riderService } from "@/services/rider/rider.service";

type User = {
  uuid: string;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  email: string;
  number?: string;
  status?: string;
  isVerified?: boolean;
};

type Rider = {
  uuid: string;
  user: User;
  licenseNumber?: string;
  plateNumber?: string;
  attachments?: string[];
  riderRegistrationStatus?: string;
  timestamps?: { createdAt?: string };
};

type RidersResponse = {
  data: Rider[];
  total: number;
  page: number;
  limit: number;
};

const STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "declined", label: "Declined" },
  { value: "approved", label: "Approved" },
];

const RiderTable: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [detailsOpen, setDetailsOpen] = useState<boolean>(false);
  const [selectedRider, setSelectedRider] = useState<Rider | null>(null);
  const [approving, setApproving] = useState<boolean>(false);

  const params = useMemo(() => {
    const p: any = { page, limit };
    if (statusFilter && statusFilter !== "all") {
      p.riderRegistrationStatus = statusFilter;
    }
    return p;
  }, [statusFilter, page, limit]);

  const { data, isLoading, isError, refetch } = useQuery<RidersResponse>({
    queryKey: ["get-riders", params],
    queryFn: async () => {
      const res = await riderService.getRiders(params);
      return res?.data;
    },
  });

  const riders = data?.data ?? [];
  const total = data?.total ?? 0;
  const lastPage = Math.max(1, Math.ceil(total / limit));

  const onChangeStatus = (value: string) => {
    setStatusFilter(value);
    setPage(1);
  };

  const openDetails = (r: Rider) => {
    setSelectedRider(r);
    setDetailsOpen(true);
  };

  const approveRider = async (r: Rider) => {
    try {
      setApproving(true);
      await riderService.updateRider(r.user.uuid, { status: "approved" });
      await refetch();
      // close modal if approving from there
      setDetailsOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setApproving(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedRider) return;
    return approveRider(selectedRider);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label className="text-sm text-muted-foreground">Registration:</label>
          <Select value={statusFilter} onValueChange={(v: string) => onChangeStatus(v)}>
            <SelectTrigger size="sm" className="min-w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Registration status</SelectLabel>
                {STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <label className="text-sm text-muted-foreground">Rows</label>
            <Select value={`${limit}`} onValueChange={(v: string) => { setLimit(Number(v)); setPage(1); }}>
              <SelectTrigger size="sm" className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 30, 40, 50].map((ps) => (
                  <SelectItem key={ps} value={`${ps}`}>
                    {ps}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="hidden sm:flex" onClick={() => setPage(1)} disabled={page <= 1}>
              <ChevronsLeft className="size-4" />
              <span className="sr-only">First</span>
            </Button>
            <Button variant="outline" size="icon" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>
              <ChevronLeft className="size-4" />
              <span className="sr-only">Previous</span>
            </Button>

            <div className="text-sm text-muted-foreground px-2">Page {page} / {lastPage}</div>

            <Button variant="outline" size="icon" onClick={() => setPage((p) => Math.min(lastPage, p + 1))} disabled={page >= lastPage}>
              <ChevronRight className="size-4" />
              <span className="sr-only">Next</span>
            </Button>
            <Button variant="outline" size="icon" className="hidden sm:flex" onClick={() => setPage(lastPage)} disabled={page >= lastPage}>
              <ChevronsRight className="size-4" />
              <span className="sr-only">Last</span>
            </Button>
          </div>

        </div>
      </div>

      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted sticky top-0 z-10">
            <TableRow>
              <TableHead className="text-muted-foreground">#</TableHead>
              <TableHead className="text-muted-foreground">Name</TableHead>
              <TableHead className="text-muted-foreground">Email</TableHead>
              <TableHead className="text-muted-foreground">Phone</TableHead>
              <TableHead className="text-muted-foreground">Registration</TableHead>
              <TableHead className="text-muted-foreground">Verified</TableHead>
              <TableHead className="text-muted-foreground">Created</TableHead>
              <TableHead className="text-muted-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
        <TableBody>
          {isLoading ? (
            // show skeleton rows while loading
            Array.from({ length: Math.min(limit, 6) }).map((_, i) => (
              <TableRow key={`skeleton-${i}`}>
                <TableCell>
                  <Skeleton className="h-4 w-6" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-36" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-48" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-28" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-32" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-28" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
              </TableRow>
            ))
          ) : isError ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-6 text-red-600">
                Failed to load riders.
                <div>
                  <Button size="sm" variant="ghost" onClick={() => refetch()}>
                    Retry
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ) : riders.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-6">
                No riders found.
              </TableCell>
            </TableRow>
          ) : (
            riders.map((r: Rider, idx: number) => (
              <TableRow key={r.uuid}>
                <TableCell>{(page - 1) * limit + idx + 1}</TableCell>
                <TableCell>
                  {r.user?.firstName} {r.user?.middleName ?? ""} {r.user?.lastName}
                </TableCell>
                <TableCell>{r.user?.email}</TableCell>
                <TableCell>{r.user?.number}</TableCell>
                <TableCell>
                  {/* registration status with styled badge */}
                  {r.riderRegistrationStatus === "approved" ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium">Approved</span>
                    </span>
                  ) : r.riderRegistrationStatus === "pending" ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-xs font-medium">Pending</span>
                    </span>
                  ) : r.riderRegistrationStatus === "declined" ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-red-100 text-red-800 text-xs font-medium">Declined</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-muted text-xs font-medium capitalize">{r.riderRegistrationStatus}</span>
                    </span>
                  )}
                </TableCell>

                <TableCell>
                  {r.user?.isVerified ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-xs font-medium items-center gap-1"><Check className="size-3"/> Verified</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex px-2 py-0.5 rounded-full bg-muted text-xs font-medium items-center gap-1"><X className="size-3"/> Unverified</span>
                    </span>
                  )}
                </TableCell>

                <TableCell>
                  {r.timestamps?.createdAt ? new Date(r.timestamps.createdAt).toLocaleString() : "-"}
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openDetails(r)} aria-label={`Details for ${r.user?.firstName}`}>
                      <Info className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      </div>

      <RiderModal
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        rider={selectedRider}
        onApprove={handleApprove}
        approving={approving}
      />
    </div>
  );
}


export default RiderTable;
