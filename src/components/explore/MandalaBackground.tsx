import heroBg from "@/assets/homepage/hero-bg.jpg"; // same file Hero.tsx uses

export default function MandalaBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* home-page hero image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#fdf1ec",
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* light wash so ring labels stay readable; lower the .30 to show more pattern */}
      <div className="absolute inset-0 bg-[#FFF6F2]/30" />
      {/* soft highlight behind the carousel */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 50% 45%, rgba(255,255,255,.45), transparent 70%)" }}
      />
    </div>
  );
}
