import { CmsImage } from "./cms-image";
import { site } from "@/lib/site";

export function LogoBadge({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={className ? `logo-badge ${className}` : "logo-badge"}>
      <CmsImage
        src="/logo.webp"
        alt={site.company}
        width={240}
        height={240}
        // Shown at 62px in the header and 120px in the footer (.ft-logo); without sizes the browser takes the 640px file.
        sizes={className?.includes("ft-logo") ? "120px" : "64px"}
        preload={priority}
      />
    </div>
  );
}
