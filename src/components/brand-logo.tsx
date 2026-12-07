import logoAsset from "@/assets/lb-business-horizontal.webp.asset.json";
import markAsset from "@/assets/lb-business-mark.webp.asset.json";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="LB Business"
      width="220"
      height="62"
      className={cn("h-11 w-auto max-w-none", className)}
    />
  );
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src={markAsset.url}
      alt=""
      aria-hidden="true"
      width="52"
      height="52"
      className={cn("h-12 w-12 object-contain", className)}
    />
  );
}
