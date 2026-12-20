import { Button } from "@/components/ui/button";
import { AppPagination } from "@/components/ui/pagination/app-pagination";
import { Link as LinkIcon, SearchIcon, X as XIcon } from "lucide-react";
import { CalendarPicker } from "@/components/ui/calendar-picker";
import { Input } from "@/components/ui/input";
import { CreateLinkDialog } from "./create-link";
import { LinkRows } from "./link-rows";
import { useLinks } from "../hooks/use-links";

export const LinkList = () => {
  const result = useLinks();
  const {
    error,
    filterParams,
    totalPages,
    isLoading,
    isFilterActive,
    updateFilters,
  } = result;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateFilters({ page: 1, search: e.target.value });
  };

  const handleClearFilters = () => {
    updateFilters({
      search: null,
      createdFrom: null,
      createdTo: null,
      page: 1,
    });
  };

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <h1 className="page-title">Links</h1>
        <CreateLinkDialog onSuccess={handleClearFilters}>
          <Button>
            <LinkIcon />
            Create link
          </Button>
        </CreateLinkDialog>
      </div>
      <div className="my-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[190px] flex-1">
          <SearchIcon className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search links"
            className="h-11 pl-11"
            placeholder="Search links"
            value={filterParams.search ?? ""}
            onChange={handleSearchChange}
          />
        </div>
        <CalendarPicker
          value={
            filterParams.createdFrom && filterParams.createdTo
              ? {
                  from: new Date(filterParams.createdFrom),
                  to: new Date(filterParams.createdTo),
                }
              : undefined
          }
          title="Date created"
          onDateChange={({ from, to }) =>
            updateFilters({
              createdFrom: from.toISOString(),
              createdTo: to.toISOString(),
              page: 1,
            })
          }
        />
        {isFilterActive && (
          <Button variant="ghost" onClick={handleClearFilters}>
            <XIcon />
            Clear filters
          </Button>
        )}
      </div>
      <LinkRows
        result={result}
        emptyMessage={
          isFilterActive
            ? "No matches. Try clearing your filters."
            : "No links yet. Select Create link to get started."
        }
      />
      {!isLoading && !error && totalPages > 1 && (
        <AppPagination
          className="mt-6"
          page={filterParams.page}
          totalPages={totalPages}
          onPageChange={(page) => updateFilters({ page })}
        />
      )}
    </>
  );
};
