import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import MuiIcon from "@/components/MuiIcon";
import { whyUs } from "@/data/home";

export default function WhyUs() {
  return (
    <section>
      <div className="sec center" id="why" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div className="eyebrow">{whyUs.eyebrow}</div>
        <Typography
          variant="h2"
          sx={{ fontSize: { xs: "1.75rem", md: "2.15rem" }, fontWeight: 600, color: "#241512", mb: 1.25 }}
        >
          {whyUs.title}
        </Typography>
        <Typography
          sx={{ color: "text.secondary", fontSize: "0.95rem", maxWidth: 620, mx: "auto", mb: 4, lineHeight: 1.65 }}
        >
          Trusted documentation support built on clarity, responsiveness, and over 17 years of hands-on experience.
        </Typography>

        <Box
          className="why"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
            gap: 2.5,
            mb: 0,
            textAlign: "left",
          }}
        >
          {whyUs.items.map((w, idx) => (
            <Paper
              key={w.title}
              elevation={0}
              className="wy"
              sx={{
                position: "relative",
                overflow: "hidden",
                p: 3.25,
                borderRadius: "18px",
                border: "1px solid #e7ddd0",
                background: "linear-gradient(180deg, #ffffff 0%, #fdfaf6 100%)",
                boxShadow: "0 10px 28px rgba(60, 20, 10, 0.05)",
                transition:
                  "transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s ease, border-color 0.25s ease",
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
                  transform: "translateY(-5px)",
                  borderColor: "#d8c3ae",
                  boxShadow: "0 18px 38px rgba(92, 10, 10, 0.11)",
                  "&::after": { transform: "scaleX(1)" },
                },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                <Box
                  className="n"
                  sx={{
                    minWidth: 52,
                    height: 46,
                    px: 1.5,
                    borderRadius: "12px",
                    bgcolor: "#faf3e9",
                    border: "1px solid #e7ddd0",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.45rem",
                    fontWeight: 700,
                    color: "primary.main",
                    lineHeight: 1,
                  }}
                >
                  {w.icon ? <MuiIcon name={w.icon} sx={{ fontSize: 24, color: "primary.main" }} /> : w.mark}
                </Box>
                <Typography
                  sx={{
                    fontFamily: '"Lora", serif',
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "#c9b8a6",
                  }}
                >
                  0{idx + 1}
                </Typography>
              </Box>

              <Typography sx={{ fontSize: "1.05rem", fontWeight: 600, color: "#241512", mb: 0.75 }}>
                {w.title}
              </Typography>
              <Typography sx={{ fontSize: "0.86rem", lineHeight: 1.6, color: "#5c524c" }}>
                {w.text}
              </Typography>
            </Paper>
          ))}
        </Box>
      </div>
    </section>
  );
}
