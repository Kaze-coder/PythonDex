import React, { useState, useCallback } from "react";
import styled, { keyframes } from "styled-components";
import ImageZoom from "./ImageZoom";

const shimmer = keyframes`
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
`;

const StyledLazyImage = styled.div`
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
  border-radius: inherit;
  width: fit-content;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .image-skeleton-loader {
    pointer-events: ${(props) => (props.$zoom ? "auto" : "none")};
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: ${(props) =>
      props.theme.mode === "dark"
        ? "linear-gradient(90deg, #0f172a 25%, #1e293b 50%, #0f172a 75%)"
        : "linear-gradient(90deg, #F1F5F9 25%, #F8FAFC 50%, #F1F5F9 75%)"};
    background-size: 200% 100%;
    animation: ${shimmer} 3s linear infinite;
  }
`;

export default function LazyImage({
  src,
  alt,
  zoomEnabled = false,
  fallbackSrc = "/images/image-not-found.png",
  skeleton = false,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);

  const handleError = useCallback(
    (e) => {
      e.target.src = fallbackSrc;
    },
    [fallbackSrc]
  );

  const handleLoad = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <StyledLazyImage {...rest} $zoom={zoomEnabled}>
      {zoomEnabled ? (
        <ImageZoom src={src} alt={alt} onError={handleError} onLoad={handleLoad} />
      ) : (
        <img src={src} alt={alt} onError={handleError} onLoad={handleLoad} />
      )}
      {(!loaded || skeleton) && <div className="image-skeleton-loader" aria-hidden="true" />}
    </StyledLazyImage>
  );
}
