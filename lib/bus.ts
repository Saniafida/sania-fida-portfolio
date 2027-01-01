/** Mutable values shared between the DOM and the render loop (no re-renders). */
export const bus = {
  px: 0, py: 0,        // pointer, -1..1
  hero: 0,             // scroll progress past the hero, 0..1
  skill: 0,            // selected skill index
  spin: 0,             // extra rotation from dragging the skill ring
  writing: false,      // a contact field has focus
  sentAt: 0,           // time the form was sent
  reduced: false,
};
