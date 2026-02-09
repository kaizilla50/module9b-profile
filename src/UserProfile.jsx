function UserProfile() {
  const name = "Kai Shimoda";
  const bio =
    "CS student who likes building things, optimizing systems, and creating real community through hackathons and club events.";

  const img =
    "https://th.bing.com/th/id/R.19cef1b98a62fc013aa2a8fa2397f991?rik=%2bD2CNU8h8CVFVw&pid=ImgRaw&r=0";

  return (
    <div
      style={{
        maxWidth: 520,
        margin: "48px auto",
        padding: 24,
        borderRadius: 16,
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        background: "white"
      }}
    >
      <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
        <img
          src={img}
          alt={`${name} profile`}
          style={{
            width: 110,
            height: 110,
            borderRadius: "50%",
            objectFit: "cover",
            border: "3px solid rgba(0,0,0,0.08)",
            flexShrink: 0,
          }}
        />

        <div style={{ minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: 24, lineHeight: 1.2 }}>
            {name}
          </h1>
          <p style={{ margin: "10px 0 0", color: "#555", lineHeight: 1.5 }}>
            {bio}
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: 18,
          paddingTop: 16,
          borderTop: "1px solid rgba(0,0,0,0.08)",
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        {["React", "JavaScript", "Hackathons", "AI/ML", "Leadership"].map(
          (tag) => (
            <span
              key={tag}
              style={{
                fontSize: 13,
                padding: "6px 10px",
                borderRadius: 999,
                background: "rgba(255, 0, 0, 0.5)",
              }}
            >
              {tag}
            </span>
          )
        )}
      </div>
    </div>
  );
}

export default UserProfile;
