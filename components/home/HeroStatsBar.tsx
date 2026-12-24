import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { hero } from "@/data/home";

export default function HeroStatsBar() {
  return (
    <section aria-label="Key highlights">
      <Box
        className="sis-stats-bar"
        sx={{
          bgcolor: "#ffffff",
          borderBottom: "1px solid #e7ddd0",
          px: "var(--side)",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          }}
        >
          {hero.stats.map((s, idx) => (
            <Box
              key={s.label}
              className="sis-stats-item"
              sx={{
                position: "relative",
                py: { xs: 2.5, md: 3.25 },
                px: { xs: 2, md: 3 },
                display: "flex",
                alignItems: "center",
                gap: 2,
                borderBottom: {
                  xs: idx < hero.stats.length - 1 ? "1px solid #e7ddd0" : "none",
                  sm: idx < 2 ? "1px solid #e7ddd0" : "none",
                  md: "none",
                },
                borderRight: {
                  xs: "none",
                  sm: idx % 2 === 0 ? "1px solid #e7ddd0" : "none",
                  md: idx < hero.stats.length - 1 ? "1px solid #e7ddd0" : "none",
                },
                transition: "background-color 0.25s ease",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: "3px",
                  background: "linear-gradient(90deg, #5c0a0a, #d4a24c)",
                  transform: "scaleX(0)",
                  transformOrigin: "left center",
                  transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                },
                "&:hover": {
                  bgcolor: "#fdfaf6",
                  "&::after": { transform: "scaleX(1)" },
                },
              }}
            >
              <Typography
                component="b"
                className="stat-val"
                sx={{
                  fontSize: { xs: "1.9rem", md: "2.25rem" },
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  color: "primary.main",
                  minWidth: "fit-content",
                }}
              >
                {s.value}
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#6b3a34",
                  lineHeight: 1.35,
                }}
              >
                {s.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </section>
  );
}
