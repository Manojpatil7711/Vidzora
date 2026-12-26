export default function ReferralBanner() {
  return (
    <aside
      aria-label="Sponsored referral"
      style={{
        width: "min(1100px, 92%)",
        margin: "28px auto 32px",
        padding: "10px 12px",
        textAlign: "center",
        border: "1px solid rgba(148,163,184,.22)",
        borderRadius: "14px",
        background: "rgba(148,163,184,.05)"
      }}
    >
      <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", opacity: .72, marginBottom: "8px" }}>
        Sponsored referral
      </div>
      <a
        href="https://hilltopads.com/?ref=398491"
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        aria-label="Visit HilltopAds"
      >
        <img
          src="https://static.hilltopads.com/other/banners/pub/huge_income/1100x90.gif"
          alt="HilltopAds publisher referral"
          loading="lazy"
          decoding="async"
          style={{ display: "block", width: "100%", maxWidth: "1100px", height: "auto", margin: "0 auto", border: 0 }}
        />
      </a>
    </aside>
  );
}
