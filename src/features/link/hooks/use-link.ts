import { useEffect, useState } from "react";
import { getLinkById } from "../api/get-link-by-id";
import type { Link } from "@/types/api";

export function useLink(linkId?: string) {
  const [result, setResult] = useState<{ id: string; link: Link | null }>();
  useEffect(() => {
    if (!linkId) return;
    let active = true;
    getLinkById(linkId)
      .then(({ data }) => {
        if (active) setResult({ id: linkId, link: data });
      })
      .catch(() => {
        if (active) setResult({ id: linkId, link: null });
      });
    return () => {
      active = false;
    };
  }, [linkId]);
  return result && result.id === linkId ? result.link : undefined;
}
