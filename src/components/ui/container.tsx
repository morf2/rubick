import type { ComponentPropsWithoutRef } from "react";

type ContainerProps = ComponentPropsWithoutRef<"div">;

export function Container({ className = "", ...props }: ContainerProps) {
  return (
    <div
      className={`px-page mx-auto w-full max-w-[var(--content-max)] ${className}`}
      {...props}
    />
  );
}
