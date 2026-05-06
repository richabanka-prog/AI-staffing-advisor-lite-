/* eslint-disable react/prop-types -- CampaignMargin notification props are internal */
import { useEffect, useMemo, useState } from "react";
import { Bell, Loader2, RefreshCw, Search, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import { cn } from "../../helpers/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { UnmappedCampaignsListFilter } from "../../api/unmappedCampaignsConstants";

function rowKey(row) {
  return `${row.clientId ?? ""}::${row.campaign}`;
}

/**
 * Bell + modal for unmapped / no-traffic campaign lists (POST social/unmapped-campaigns).
 */
export function MarginNoTrafficNotification({
  listFilter,
  onListFilterChange,
  campaignEntries,
  isLoading,
  isError,
  error,
  onRetry,
  onRefreshList,
  isRefreshListFetching,
  isRefreshListDisabled,
  onDeleteCampaign,
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [deletingKey, setDeletingKey] = useState(null);
  const [confirmDeleteItem, setConfirmDeleteItem] = useState(null);

  const showDelete = listFilter === UnmappedCampaignsListFilter.NO_TRAFFIC && !!onDeleteCampaign;

  useEffect(() => {
    if (!open) setSearch("");
  }, [open]);

  const uniqueRows = useMemo(() => {
    const raw = Array.isArray(campaignEntries) ? campaignEntries : [];
    const seen = new Set();
    const out = [];
    for (const row of raw) {
      const campaign = row?.campaign ?? "";
      if (!campaign) continue;
      const clientId = row?.clientId ?? "";
      const key = rowKey({ campaign, clientId });
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ campaign, clientId, key });
    }
    return out;
  }, [campaignEntries]);

  const count = uniqueRows.length;

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return uniqueRows;
    return uniqueRows.filter((r) => r.campaign.toLowerCase().includes(q));
  }, [uniqueRows, search]);

  const renderRefreshButton = () =>
    onRefreshList ? (
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="h-8 w-8 shrink-0 bg-background shadow-sm"
        title="Refresh list"
        aria-label="Refresh campaign list"
        disabled={isRefreshListDisabled}
        onClick={() => onRefreshList()}
      >
        <RefreshCw
          className={`h-4 w-4 ${isRefreshListFetching ? "animate-spin" : ""}`}
          aria-hidden
        />
      </Button>
    ) : null;

  const dialogSubtitle =
    listFilter === UnmappedCampaignsListFilter.UNMAPPED
      ? "These campaigns are not mapped to any client. Please review and take corrective action."
      : "These campaigns belong to the selected client. Margins have been configured, but no social traffic has been received yet.";

  return (
    <>
      <div className="relative inline-flex shrink-0">
        <Button
          type="button"
          variant="secondary"
          className="h-9 gap-2 px-3 shadow-sm"
          title={
            count > 0
              ? `${count} campaign(s) in current list — click to view`
              : "Campaign lists — click to view"
          }
          aria-label={
            count > 0
              ? `View ${count} campaign${count !== 1 ? "s" : ""} in current list`
              : "Campaign lists — open dialog"
          }
          onClick={() => setOpen(true)}
        >
          <Bell className="h-4 w-4 shrink-0" aria-hidden />
          <span className="text-xs font-medium">Needs Attention</span>
        </Button>
        {count > 0 ? (
          <Badge
            variant="destructive"
            className="absolute -right-2 -top-2 flex h-5 min-w-[1.25rem] items-center justify-center px-1 text-[10px] leading-none"
          >
            {count > 99 ? "99+" : count}
          </Badge>
        ) : null}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl border border-border bg-card">
          <DialogHeader
            className={cn(
              onRefreshList &&
                "flex flex-row items-start gap-3 space-y-0 pr-14 text-left sm:pr-16 sm:text-left"
            )}
          >
            <div className={cn("space-y-1.5", onRefreshList && "min-w-0 flex-1")}>
              <DialogTitle className="text-foreground">Campaign lists</DialogTitle>
              <p className="text-sm text-muted-foreground">{dialogSubtitle}</p>
            </div>
            {onRefreshList ? <div className="shrink-0 pt-0.5">{renderRefreshButton()}</div> : null}
          </DialogHeader>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant={
                listFilter === UnmappedCampaignsListFilter.NO_TRAFFIC ? "default" : "outline"
              }
              className={
                listFilter === UnmappedCampaignsListFilter.NO_TRAFFIC ? "" : "bg-background"
              }
              onClick={() => onListFilterChange?.(UnmappedCampaignsListFilter.NO_TRAFFIC)}
            >
              No traffic
            </Button>
            <Button
              type="button"
              size="sm"
              variant={listFilter === UnmappedCampaignsListFilter.UNMAPPED ? "default" : "outline"}
              className={listFilter === UnmappedCampaignsListFilter.UNMAPPED ? "" : "bg-background"}
              onClick={() => onListFilterChange?.(UnmappedCampaignsListFilter.UNMAPPED)}
            >
              Unmapped
            </Button>
          </div>

          {isLoading ? (
            <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Loading…
            </div>
          ) : isError ? (
            <div className="space-y-3 py-2">
              <p className="text-sm text-destructive">
                {error?.message || "Could not load this list."}
              </p>
              {!onRefreshList && onRetry ? (
                <Button type="button" variant="outline" size="sm" onClick={() => onRetry()}>
                  Retry
                </Button>
              ) : null}
            </div>
          ) : count === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No campaigns in this list right now.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="no-traffic-search" className="text-xs text-muted-foreground">
                  Search
                </Label>
                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden
                  />
                  <Input
                    id="no-traffic-search"
                    type="search"
                    placeholder="Filter by campaign name…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-background pl-9"
                  />
                </div>
              </div>
              <div className="max-h-[min(18rem,36vh)] overflow-y-auto rounded-md border border-border">
                <ul className="divide-y divide-border">
                  {filteredRows.length === 0 ? (
                    <li className="px-3 py-6 text-center text-sm text-muted-foreground">
                      No matches.
                    </li>
                  ) : (
                    filteredRows.map((row) => (
                      <li
                        key={row.key}
                        className="flex items-start justify-between gap-2 break-words px-3 py-2.5 text-sm text-foreground hover:bg-muted/40"
                      >
                        <span className="min-w-0 flex-1 break-words">{row.campaign}</span>
                        {showDelete ? (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                            disabled={deletingKey === row.key}
                            title="Delete campaign"
                            aria-label={`Delete ${row.campaign}`}
                            onClick={() => setConfirmDeleteItem(row)}
                          >
                            {deletingKey === row.key ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </Button>
                        ) : null}
                      </li>
                    ))
                  )}
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                Showing {filteredRows.length} of {count} campaign{count !== 1 ? "s" : ""}
              </p>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={confirmDeleteItem != null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setConfirmDeleteItem(null);
        }}
      >
        <AlertDialogContent className="border border-border bg-card">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">Delete this campaign?</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  This removes the campaign and its margin configuration for the client shown in the
                  row. This cannot be undone.
                </p>
                {confirmDeleteItem?.campaign ? (
                  <p className="break-words font-medium text-foreground">
                    {confirmDeleteItem.campaign}
                  </p>
                ) : null}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel type="button">Cancel</AlertDialogCancel>
            <AlertDialogAction
              type="button"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={async (e) => {
                e.preventDefault();
                const item = confirmDeleteItem;
                if (!item?.campaign || !onDeleteCampaign) {
                  setConfirmDeleteItem(null);
                  return;
                }
                setConfirmDeleteItem(null);
                try {
                  setDeletingKey(item.key);
                  await onDeleteCampaign({
                    campaignName: item.campaign,
                    clientId: item.clientId || "",
                  });
                } finally {
                  setDeletingKey(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
