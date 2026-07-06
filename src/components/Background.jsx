import Stars from "./Stars";

export default function Background() {
  return (
    <>
      <div
        className="fixed inset-0 -z-50"
        style={{
          background:
            "linear-gradient(160deg, #F6E9DD 0%, #F0DCCB 35%, #E8C9BE 70%, #E3B9B0 100%)",
        }}
      />

      <Stars />

      <div className="fixed -top-32 left-1/4 -z-40 h-[400px] w-[400px] rounded-full bg-[#C9A876]/20 blur-[140px]" />

      <div className="fixed bottom-[-160px] right-1/4 -z-40 h-[380px] w-[380px] rounded-full bg-[#B98A8A]/20 blur-[140px]" />

      <div
        className="fixed inset-0 -z-30 opacity-[0.05]"
        style={{
          backgroundImage: `
            radial-gradient(circle, #6b5544 1px, transparent 1px)
          `,
          backgroundSize: "22px 22px",
        }}
      />
    </>
  );
}