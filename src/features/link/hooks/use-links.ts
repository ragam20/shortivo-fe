import { useEffect, useMemo, useState } from "react";
import { GetLinkList } from "../api/get-links";
import type { ApiResponse, Link } from "@/types/api";

const LINKS_PER_PAGE = 10;

export type FilterParams = {
  search?: string | null;
  createdFrom?: string | null;
  createdTo?: string | null;
  page: number;
  limit?: number;
};

export const useLinks = (pageSize = LINKS_PER_PAGE) => {
  const [error, setError] = useState(false);
  const [links, setLinks] = useState<Link[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [filterParams, setFilterParams] = useState<FilterParams>({
    page: 1,
    limit: pageSize,
  });

  const isFilterActive = useMemo(() => {
    return (
      !!filterParams.search ||
      !!filterParams.createdTo ||
      !!filterParams.createdFrom
    );
  }, [filterParams]);

  const applyResponse = (resp: ApiResponse<Link[]>, limit: number) => {
    setLinks(resp.data);

    const nextTotalPages =
      resp.meta?.totalPage ??
      Math.max(
        1,
        Math.ceil((resp.meta?.totalItem ?? resp.data.length) / limit),
      );

    setTotalPages(nextTotalPages);
  };

  const updateFilters = (updates: Partial<FilterParams>) => {
    setFilterParams((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  useEffect(() => {
    let isCancelled = false;

    const syncLinks = async () => {
      setIsLoading(true);

      try {
        const q = buildQuery(filterParams);
        const resp = await GetLinkList(q);

        if (isCancelled) {
          return;
        }

        setError(false);
        applyResponse(resp, filterParams.limit ?? LINKS_PER_PAGE);
      } catch {
        if (!isCancelled) setError(true);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    void syncLinks();

    return () => {
      isCancelled = true;
    };
  }, [filterParams]);

  return {
    links,
    error,
    totalPages,
    isLoading,
    filterParams,
    isFilterActive,
    updateFilters,
    refetch: () => setFilterParams((prev) => ({ ...prev })),
  };
};

function buildQuery(params: FilterParams) {
  const query = new URLSearchParams();

  if (params.search) query.append("search", params.search);
  if (params.createdTo) query.append("created_to", params.createdTo);
  if (params.createdFrom) query.append("created_from", params.createdFrom);

  query.append("page", params.page.toString());
  query.append(
    "limit",
    params.limit ? params.limit?.toString() : LINKS_PER_PAGE.toString(),
  );

  return query.toString();
}
