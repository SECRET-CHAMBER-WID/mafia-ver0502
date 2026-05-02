/**
 * Decorative full-page background: subtle grid, vignette, and corner color glows.
 * Pointer-events disabled so it never blocks interaction.
 */
export function BackgroundFX() {
  return (
    <>
      <div
        className="fixed inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,255,200,0.5) 1px, transparent 1px),linear-gradient(90deg, rgba(0,255,200,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, transparent 0%, rgba(0,0,0,0.6) 100%)",
        }}
      />
      <div
        className="fixed top-0 left-0 w-[60vw] h-[60vw] rounded-full pointer-events-none opacity-[0.08]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,200,1) 0%, transparent 70%)",
          transform: "translate(-30%, -30%)",
        }}
      />
      <div
        className="fixed bottom-0 right-0 w-[60vw] h-[60vw] rounded-full pointer-events-none opacity-[0.06]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,40,85,1) 0%, transparent 70%)",
          transform: "translate(30%, 30%)",
        }}
      />
    </>
  );
}
