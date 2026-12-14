import { Children, isValidElement, type ReactNode } from "react";

type CircuitUnderlayProps = {
  className?: string;
  size?: "compact" | "body" | "heading";
} & (
  | { children: ReactNode; paragraphs?: never }
  | { children?: never; paragraphs: readonly string[] }
);

function getUnderlayText(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }

      if (isValidElement<{ children?: ReactNode }>(child)) {
        return getUnderlayText(child.props.children);
      }

      return "";
    })
    .join("");
}

export function CircuitUnderlay({
  children,
  paragraphs,
  className,
  size = "body",
}: CircuitUnderlayProps) {
  const Wrapper = paragraphs ? "div" : "span";

  return (
    <Wrapper
      className={["circuit-text-underlay", className].filter(Boolean).join(" ")}
      data-circuit-underlay={size}
    >
      <Wrapper className="circuit-text-underlay-shadow" aria-hidden="true" inert>
        {paragraphs ? paragraphs.map((text) => (
          <p key={text}><span className="circuit-text-underlay-shadow-shape" data-circuit-shadow={text} /></p>
        )) : (
          <span className="circuit-text-underlay-shadow-shape" data-circuit-shadow={getUnderlayText(children)} />
        )}
      </Wrapper>
      <Wrapper className="circuit-text-underlay-content">
        {paragraphs ? paragraphs.map((text) => <p key={text}>{text}</p>) : children}
      </Wrapper>
    </Wrapper>
  );
}
