import type { ReactNode, Ref } from "react";

export function Container({
  children,
  className = "",
  wide = false,
  ref,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
  ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={ref}
      className={`mx-auto w-full px-6 ${wide ? "max-w-5xl" : "max-w-3xl"} ${className}`}
    >
      {children}
    </div>
  );
}
