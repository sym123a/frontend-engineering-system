import type { ComponentPropsWithoutRef } from "react";

import { type ButtonVariant, type ButtonSize, getButtonClassName } from "./button-styles";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  onClick?: () => void;
};

export const Button = ({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button type={type} className={getButtonClassName({ variant, size, className })} {...props} />
  );
};
