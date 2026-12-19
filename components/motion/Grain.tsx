/**
 * Film-grain overlay: faint noise over the whole page that jitters in coarse steps, which gives
 * flat dark surfaces a bit of texture. Pure CSS (see .grain in globals.css), so it costs no
 * JavaScript. Stands still under reduced motion.
 */
export function Grain() {
  return <div aria-hidden="true" className="grain" />;
}
