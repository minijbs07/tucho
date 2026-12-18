// Timeline is relative to the sticky viewport below the header.
// On older WebKit, seek the same keyframes once per display refresh.
type TimelineWindow = Window & {
  ViewTimeline?: new (options: {
    subject: Element;
    inset: string;
  }) => AnimationTimeline;
};
export function animatePlating(
  section: HTMLElement,
  layers: readonly (readonly [
    string,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ])[],
) {
  const hero = section.querySelector<HTMLElement>(".hero")!;
  const stage = section.querySelector<HTMLElement>(".stage")!;
  const view = (window as unknown as TimelineWindow).ViewTimeline;
  const media = matchMedia(
    "(prefers-reduced-motion:no-preference) and (min-height:661px)",
  );
  let dispose: () => void = () => {};
  function build() {
    dispose();
    if (!media.matches) return;

    const inset = parseFloat(getComputedStyle(hero).top) || 0;
    const timeline =
      view && CSS.supports("animation-range", "contain 0% contain 100%")
        ? new view({ subject: section, inset: inset + "px 0px" })
        : null;
    const running: Animation[] = [];
    function play(selector: string, frames: Keyframe[]) {
      const el = section.querySelector<HTMLElement>(selector)!;
      const opts = timeline
        ? {
            timeline,
            rangeStart: "contain 0%",
            rangeEnd: "contain 100%",
            duration: "auto" as const,
          }
        : { duration: 1000 };
      const keys = [...frames];
      if (Number(frames[0].offset) > 0)
        keys.unshift({ ...frames[0], offset: 0 });
      if (Number(frames[frames.length - 1].offset) < 1)
        keys.push({ ...frames[frames.length - 1], offset: 1 });
      const a = el.animate(keys, { ...opts, fill: "both" });
      if (!timeline) a.pause();
      running.push(a);
    }
    const size = stage.offsetWidth;
    layers.forEach(([name, , fromX, fromY, angle, x, y, final], i) => {
      const squash = ["one", "two", "three", "four", "five", "six"].includes(
        name,
      )
        ? 0.69
        : 1;
      const begin = 0.022 * i;
      play("." + name, [
        {
          offset: begin,
          transform:
            "translate3d(-50%,-50%,0) rotate(" + angle + "deg) scaleY(1)",
          easing: "ease-in-out",
        },
        {
          offset: begin + 0.52,
          transform:
            "translate3d(calc(-50% + " +
            (size * (x - fromX)) / 100 +
            "px),calc(-50% + " +
            (size * (y - fromY)) / 100 +
            "px),0) rotate(" +
            final +
            "deg) scaleY(" +
            squash +
            ")",
        },
      ]);
    });
    const hide = (selector: string, from: number, to: number) =>
      play(selector, [
        {
          offset: from,
          opacity: 1,
          visibility: "visible",
          transform: "translateY(0)",
        },
        {
          offset: to,
          opacity: 0,
          visibility: "hidden",
          transform: "translateY(-28px)",
        },
      ]);
    hide(".hint", 0, 0.14);
    hide(".seal", 0, 0.17);
    hide(".copy>div", 0.21, 0.39);
    play(".served", [
      {
        offset: 0.38,
        opacity: 0,
        visibility: "hidden",
        transform: "translateY(40px)",
      },
      {
        offset: 0.56,
        opacity: 1,
        visibility: "visible",
        transform: "translateY(0)",
      },
    ]);
    play(".ink", [
      { offset: 0.24, opacity: 0, transform: "scale(.01)" },
      { offset: 0.29, opacity: 1, transform: "scale(1.05)" },
      { offset: 0.48, opacity: 1, transform: "scale(5)" },
    ]);
    play(".stage", [
      { offset: 0, transform: "translateY(-2%) scale(1)" },
      { offset: 0.48, transform: "translateY(3%) scale(1.09)" },
      { offset: 1, transform: "translateY(-4%) scale(1.04)" },
    ]);
    play(".dust", [
      { offset: 0.2, opacity: 1, transform: "translateY(0)" },
      { offset: 0.68, opacity: 0, transform: "translateY(21%)" },
    ]);
    play(".coast", [
      { offset: 0.24, opacity: 0.65 },
      { offset: 0.48, opacity: 0.22 },
    ]);
    let frame = 0;
    const top = section.offsetTop - inset,
      travel = Math.max(section.offsetHeight - hero.offsetHeight, 1);
    function seek() {
      frame = 0;
      const at = Math.min(1, Math.max(0, (scrollY - top) / travel)) * 1000;
      for (const anim of running) anim.currentTime = at;
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(seek);
    }
    if (!timeline) {
      seek();
      window.addEventListener("scroll", scroll, { passive: true });
    }
    dispose = () => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
      running.forEach((a) => a.cancel());
    };
  }
  const resize = new ResizeObserver(build);
  resize.observe(stage);
  resize.observe(section);
  media.addEventListener("change", build);
  build();
  return () => {
    resize.disconnect();
    media.removeEventListener("change", build);
    dispose();
  };
}
