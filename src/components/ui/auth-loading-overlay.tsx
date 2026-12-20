import { LoaderCircle } from "lucide-react";

export const AuthLoadingOverlay = ({ label }: { label: string }) => (
  <div
    role="status"
    className="fixed inset-0 z-50 flex items-center justify-center gap-3 bg-white/90 font-medium backdrop-blur-sm"
  >
    <LoaderCircle className="size-6 animate-spin text-primary" />
    {label}…
  </div>
);
