import { useLayoutEffect, useRef, useState } from "react";

type TourStep = {
  target: string;
  title: string;
  description: string;
};

export function ProductTour({ steps, onClose, onCreate, createLabel }: {
  steps: TourStep[];
  onClose: () => void;
  onCreate: () => void;
  createLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const spotlight = useRef<HTMLDivElement>(null);
  const step = steps[index];
  const last = index === steps.length - 1;

  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  useLayoutEffect(() => {
    const element = dialog.current;
    const outline = spotlight.current;
    if (!element || !outline) return;

    const target = document.querySelector<HTMLElement>(`[data-tour="${step.target}"]`);
    target?.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    heading.current?.focus({ preventScroll: true });

    function position() {
      if (!element || !outline) return;
      const rect = target?.getBoundingClientRect();
      const visible = rect && rect.bottom > 0 && rect.top < window.innerHeight &&
        rect.right > 0 && rect.left < window.innerWidth;
      outline.hidden = !visible;
      element.dataset.panel = visible && rect.top > window.innerHeight - rect.bottom ? "top" : "bottom";
      if (!visible) return;

      const left = Math.max(4, rect.left - 5);
      const top = Math.max(4, rect.top - 5);
      outline.style.left = `${left}px`;
      outline.style.top = `${top}px`;
      outline.style.width = `${Math.max(0, Math.min(window.innerWidth - 4, rect.right + 5) - left)}px`;
      outline.style.height = `${Math.max(0, Math.min(window.innerHeight - 4, rect.bottom + 5) - top)}px`;
    }

    position();
    const observer = new ResizeObserver(position);
    if (target) observer.observe(target);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [step.target]);

  return (
    <dialog className="product-tour" ref={dialog} aria-labelledby="product-tour-title" onCancel={(event) => {
      event.preventDefault();
      onClose();
    }}>
      <div className="tour-spotlight" ref={spotlight} aria-hidden="true" />
      <div className="tour-panel">
        <p className="step-count">Step {index + 1} of {steps.length}</p>
        <h2 id="product-tour-title" ref={heading} tabIndex={-1}>{step.title}</h2>
        <p>{step.description}</p>
        <div className="tour-actions">
          <button className="button secondary tour-dismiss" type="button" onClick={onClose}>{last ? "Done" : "Skip tour"}</button>
          {index > 0 && <button className="button secondary" type="button" onClick={() => setIndex(index - 1)}>Back</button>}
          {last
            ? <button className="button primary" type="button" onClick={onCreate}>{createLabel}</button>
            : <button className="button primary" type="button" onClick={() => setIndex(index + 1)}>Next</button>}
        </div>
      </div>
    </dialog>
  );
}
