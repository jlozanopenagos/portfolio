/** Interactive reel controller for project image carousels. */
class ProjectCarousel {
  private readonly root: HTMLElement;
  private readonly track: HTMLElement;
  private readonly slides: HTMLElement[];
  private readonly counter: HTMLElement | null;
  private readonly dots: HTMLButtonElement[];
  private readonly total: number;
  private readonly intervalMs: number;
  private readonly reducedMotion: MediaQueryList;

  private index = 0;
  private isPausedByUser = false;
  private isInViewport = true;
  private timerId: number | null = null;

  constructor(root: HTMLElement, signal: AbortSignal, intervalMs: number) {
    this.root = root;
    const track = root.querySelector<HTMLElement>("[data-carousel-track]");
    this.total = Number(root.dataset.total ?? 0);
    if (!track || this.total < 2) {
      throw new Error("ProjectCarousel requires a track and at least 2 slides.");
    }

    this.track = track;
    this.slides = Array.from(root.querySelectorAll<HTMLElement>("[data-carousel-slide]"));
    this.counter = root.querySelector("[data-carousel-counter]");
    this.dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-carousel-dot]"));
    this.intervalMs = intervalMs;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    this.bindEvents(signal);
    this.goTo(0);
    this.syncAutoplay();
  }

  private bindEvents(signal: AbortSignal): void {
    const prevBtn = this.root.querySelector<HTMLButtonElement>("[data-carousel-prev]");
    const nextBtn = this.root.querySelector<HTMLButtonElement>("[data-carousel-next]");

    prevBtn?.addEventListener("click", () => this.goTo(this.index - 1), { signal });
    nextBtn?.addEventListener("click", () => this.goTo(this.index + 1), { signal });

    this.dots.forEach((dot, dotIndex) => {
      dot.addEventListener("click", () => this.goTo(dotIndex), { signal });
    });

    this.root.addEventListener("mouseenter", () => {
      this.isPausedByUser = true;
      this.stopTimer();
    }, { signal });

    this.root.addEventListener("mouseleave", () => {
      if (!this.root.contains(document.activeElement)) {
        this.isPausedByUser = false;
        this.syncAutoplay();
      }
    }, { signal });

    this.root.addEventListener("focusin", () => {
      this.isPausedByUser = true;
      this.stopTimer();
    }, { signal });

    this.root.addEventListener("focusout", (event) => {
      const nextTarget = event.relatedTarget;
      if (!(nextTarget instanceof Node) || !this.root.contains(nextTarget)) {
        if (!this.root.matches(":hover")) {
          this.isPausedByUser = false;
          this.syncAutoplay();
        }
      }
    }, { signal });

    this.root.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        this.goTo(this.index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        this.goTo(this.index + 1);
      }
    }, { signal });

    document.addEventListener("visibilitychange", () => this.syncAutoplay(), { signal });
    this.reducedMotion.addEventListener("change", () => this.syncAutoplay(), { signal });

    const observer = new IntersectionObserver(
      (entries) => {
        this.isInViewport = entries.some((entry) => entry.isIntersecting);
        this.syncAutoplay();
      },
      { threshold: 0.25 },
    );
    observer.observe(this.root);

    const pagination = this.root.querySelector<HTMLElement>("[data-carousel-pagination]");
    const resizeObserver = new ResizeObserver(() => {
      if (!pagination || !this.counter) return;
      const showCounter = pagination.scrollWidth > pagination.clientWidth + 1;
      if (showCounter && pagination.contains(document.activeElement)) nextBtn?.focus();
      pagination.inert = showCounter;
      pagination.style.visibility = showCounter ? "hidden" : "";
      this.counter.hidden = !showCounter;
    });
    if (pagination) resizeObserver.observe(pagination);

    signal.addEventListener("abort", () => {
      this.stopTimer();
      observer.disconnect();
      resizeObserver.disconnect();
    });
  }

  private goTo(nextIndex: number): void {
    this.index = ((nextIndex % this.total) + this.total) % this.total;
    if (this.counter) this.counter.textContent = `${this.index + 1} / ${this.total}`;
    this.track.style.transform = `translate3d(-${this.index * 100}%, 0, 0)`;

    this.slides.forEach((slide, slideIndex) => {
      slide.setAttribute("aria-hidden", String(slideIndex !== this.index));
    });

    this.dots.forEach((dot, dotIndex) => {
      const active = dotIndex === this.index;
      dot.dataset.active = String(active);
      if (active) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  private startTimer(): void {
    if (this.timerId !== null) return;
    this.timerId = window.setInterval(() => {
      this.goTo(this.index + 1);
    }, this.intervalMs);
  }

  private stopTimer(): void {
    if (this.timerId === null) return;
    window.clearInterval(this.timerId);
    this.timerId = null;
  }

  private syncAutoplay(): void {
    const canPlay =
      !this.isPausedByUser &&
      this.isInViewport &&
      !document.hidden &&
      !this.reducedMotion.matches;

    if (canPlay) {
      this.startTimer();
    } else {
      this.stopTimer();
    }
  }
}

let activeController: AbortController | null = null;

export const initProjectCarousels = (): void => {
  activeController?.abort();
  activeController = new AbortController();
  const { signal } = activeController;

  document.querySelectorAll<HTMLElement>("[data-carousel]").forEach((element, index) => {
    new ProjectCarousel(element, signal, 3800 + index * 1100);
  });

  document.addEventListener("astro:before-swap", () => activeController?.abort(), {
    once: true,
    signal,
  });
};
