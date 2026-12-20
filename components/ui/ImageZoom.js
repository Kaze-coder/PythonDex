import React, { useEffect, useRef, useState } from "react";

export default function ImageZoom({ src, alt, align = "center", ...rest }) {
  const wrapperRef = useRef(null);
  const dialogRef = useRef(null);
  const [hasInstructionsSibling, setHasInstructionsSibling] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (wrapperRef.current) {
      const next = wrapperRef.current.nextElementSibling;
      if (next?.tagName === "H2" && next.id === "instructions") {
        setHasInstructionsSibling(true);
      }
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isZoomed) {
      if (!dialog.open) dialog.showModal?.();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close?.();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isZoomed]);

  return (
    <div
      ref={wrapperRef}
      className={align ? `align-${align}` : undefined}
      style={hasInstructionsSibling ? { marginBottom: "16px" } : undefined}
    >
      <div data-rmiz="">
        <div data-rmiz-content="found" style={{ visibility: isZoomed ? "hidden" : "visible" }}>
          <img
            alt={alt}
            src={src}
            className="zoomable-image"
            onClick={() => setIsZoomed(true)}
            {...rest}
          />
        </div>
        <dialog
          ref={dialogRef}
          aria-modal="true"
          className="image-overlay-class"
          data-rmiz-modal=""
          onClick={() => setIsZoomed(false)}
          onCancel={() => setIsZoomed(false)}
          role="dialog"
        >
          <div data-rmiz-modal-overlay={isZoomed ? "visible" : "hidden"} />
          <div data-rmiz-modal-content="">
            {isZoomed && (
              <>
                <img
                  alt={alt}
                  src={src}
                  data-rmiz-modal-img=""
                  style={{
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    maxWidth: "90vw",
                    maxHeight: "90vh",
                    objectFit: "contain",
                  }}
                />
                <button
                  aria-label="Minimize image"
                  data-rmiz-btn-unzoom=""
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed(false);
                  }}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    data-rmiz-btn-unzoom-icon="true"
                    fill="currentColor"
                    focusable="false"
                    viewBox="0 0 16 16"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M 14.144531 1.148438 L 9 6.292969 L 9 3 L 8 3 L 8 8 L 13 8 L 13 7 L 9.707031 7 L 14.855469 1.851563 Z M 8 8 L 3 8 L 3 9 L 6.292969 9 L 1.148438 14.144531 L 1.851563 14.855469 L 7 9.707031 L 7 13 L 8 13 Z" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </dialog>
      </div>
    </div>
  );
}
