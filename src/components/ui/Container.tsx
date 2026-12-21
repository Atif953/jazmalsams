import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Swiss-grid layout container aligned to 1440px desktop reference with safe mobile gutters.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12",
        className
      )}
    >
      {children}
    </div>
  );
}
