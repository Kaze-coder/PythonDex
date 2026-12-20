import React, { createContext, useContext } from "react";

const SkeletonThemeContext = createContext({});

function buildStyle({
  baseColor,
  highlightColor,
  width,
  height,
  borderRadius,
  circle,
  direction,
  duration,
  enableAnimation = true,
}) {
  const style = {};
  if (direction === "rtl") style["--animation-direction"] = "reverse";
  if (typeof duration === "number") style["--animation-duration"] = `${duration}s`;
  if (!enableAnimation) style["--pseudo-element-display"] = "none";
  if (typeof width === "string" || typeof width === "number") style.width = width;
  if (typeof height === "string" || typeof height === "number") style.height = height;
  if (typeof borderRadius === "string" || typeof borderRadius === "number") {
    style.borderRadius = borderRadius;
  }
  if (circle) style.borderRadius = "50%";
  if (baseColor !== undefined) style["--base-color"] = baseColor;
  if (highlightColor !== undefined) style["--highlight-color"] = highlightColor;
  return style;
}

export default function Skeleton({
  count = 1,
  wrapper: Wrapper,
  className,
  containerClassName,
  containerTestId,
  circle = false,
  style,
  ...rest
}) {
  const themeCtx = useContext(SkeletonThemeContext);
  const cleaned = {};
  for (const [k, v] of Object.entries(rest)) {
    if (v !== undefined) cleaned[k] = v;
  }
  const merged = { ...themeCtx, ...cleaned, circle };
  const finalStyle = { ...style, ...buildStyle(merged) };
  let cls = "react-loading-skeleton";
  if (className) cls += ` ${className}`;

  const inline = merged.inline ?? false;
  const items = [];
  const total = Math.ceil(count);

  for (let i = 0; i < total; i++) {
    let itemStyle = finalStyle;
    if (total > count && i === total - 1) {
      const w = itemStyle.width ?? "100%";
      const frac = count % 1;
      const partialWidth = typeof w === "number" ? w * frac : `calc(${w} * ${frac})`;
      itemStyle = { ...itemStyle, width: partialWidth };
    }
    const span = (
      <span className={cls} style={itemStyle} key={i}>
        {"\u200C"}
      </span>
    );
    if (inline) {
      items.push(span);
    } else {
      items.push(
        <React.Fragment key={i}>
          {span}
          <br />
        </React.Fragment>
      );
    }
  }

  return (
    <span
      className={containerClassName}
      data-testid={containerTestId}
      aria-live="polite"
      aria-busy={merged.enableAnimation ?? true}
    >
      {Wrapper
        ? items.map((el, idx) => <Wrapper key={idx}>{el}</Wrapper>)
        : items}
    </span>
  );
}
