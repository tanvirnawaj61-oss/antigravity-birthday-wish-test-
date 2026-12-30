/**
 * AmbientBackdrop — Soft layered pearl, blush, and muted-lilac museum atmosphere
 * with subtle grain texture and delicate architectural rose-gold framing.
 */
export function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-backdrop__orb ambient-backdrop__orb--rose" />
      <div className="ambient-backdrop__orb ambient-backdrop__orb--lilac" />
      <div className="ambient-backdrop__grain" />
      <div className="ambient-backdrop__frame" />
    </div>
  );
}
