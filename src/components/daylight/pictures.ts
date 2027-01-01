/**
 * Loads each lazy picture once its place is less than a screen away.
 *
 * The browser goes by what can be seen. A picture behind a closed circle can
 * not be seen, so the browser would only fetch it while the circle opens, and
 * the circle would open on an empty ground. This starts with the first scroll,
 * so the pictures of the first screen have the network for themselves.
 */
export function loadPicturesAhead() {
  let timer = 0

  function load() {
    timer = 0
    const { innerWidth, innerHeight } = window
    for (const picture of document.querySelectorAll<HTMLImageElement>(
      "img[loading='lazy']"
    )) {
      // A picture that is not on the page in this layout has no width.
      const { width, top, right, bottom, left } =
        picture.getBoundingClientRect()
      if (
        width > 0 &&
        top < 2 * innerHeight &&
        bottom > -innerHeight &&
        left < 2 * innerWidth &&
        right > -innerWidth
      )
        picture.loading = "eager"
    }
  }

  function schedule() {
    timer ||= window.setTimeout(load, 100)
  }

  // Captured, because the strips that scroll sideways do not bubble.
  const options = { capture: true, passive: true }
  window.addEventListener("scroll", schedule, options)
  return () => {
    clearTimeout(timer)
    window.removeEventListener("scroll", schedule, options)
  }
}
