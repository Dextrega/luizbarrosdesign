import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "./Icons";

/**
 * Design System → OMN1-DS `ButtonCTA` (Figma DS node 6:9388 · code: packages/ui-web/src/components/button-cta).
 * Props mirror the DS matrix: size (SM 32px / MD 48px) × variant (Neutral | Inverse) × appearance (Solid | Outlined | Ghost).
 * States are CSS, as in the DS: Hovered → :hover, Pressed → :active, Focused → :focus-visible.
 * Colours come only from semantic theme tokens (see `--t-*` in styles.css), never from hard-coded hex.
 * Renders <a> when it navigates and <button> when there is no destination.
 */
type Common = {
  size?: "sm" | "md";
  variant?: "neutral" | "inverse";
  appearance?: "solid" | "outlined" | "ghost";
  trailingIcon?: boolean;
  children: ReactNode;
};
export type ButtonCTAProps = Common & (
  | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children">)
  | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">)
);

export function ButtonCTA(props: ButtonCTAProps) {
  const { size = "md", variant = "neutral", appearance = "solid", trailingIcon, children, className = "", ...rest } = props;
  const cls = `cta cta--${size} cta--${variant} cta--${appearance} ${className}`.trim();
  const icon = size === "sm" ? 16 : 20; // DS icon px: SM 16 · MD 20
  const content = (<><span>{children}</span>{trailingIcon && <ArrowUpRight width={icon} height={icon} aria-hidden="true" />}</>);
  if (props.href !== undefined) {
    const { href, ...a } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return <a className={cls} href={href} data-ds="ButtonCTA" {...a}>{content}</a>;
  }
  return <button type="button" className={cls} data-ds="ButtonCTA" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{content}</button>;
}
