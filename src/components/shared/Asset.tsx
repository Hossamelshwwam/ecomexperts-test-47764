import type { ComponentPropsWithoutRef } from "react";

type AssetProps = Omit<ComponentPropsWithoutRef<"img">, "src"> & {
  name: string;
};

export function Asset({ name, alt = "", ...props }: AssetProps) {
  return <img alt={alt} src={`${import.meta.env.BASE_URL}assets/${name}`} {...props} />;
}
