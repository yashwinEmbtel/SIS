import Box from "@mui/material/Box";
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
          sx={{
            fontSize: { xs: "1.75rem", md: "2.15rem" },
            fontWeight: 600,
            color: "#241512",
            mb: 3.5,
          }}
        >
          {whyUs.title}
        </Typography>

        <Box
          className="why"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
            gap: 2.25,
            mb: "0 !important",
            textAlign: "left",
          }}
        >
          {whyUs.items.map((w) => (
            <Box
              key={w.title}
              className="wy"
              sx={{
                p: 3.25,
                borderRadius: "16px",
                bgcolor: "#f7f0e6 !important",
                border: "1px solid #eadfd2",
                transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease, border-color 0.25s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  borderColor: "#d4b59e",
                  boxShadow: "0 14px 30px rgba(92, 10, 10, 0.09)",
                },
              }}
            >
              <Box
                className="n"
                sx={{
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  color: "primary.main",
                  lineHeight: 1.1,
                  mb: 1.25,
                }}
              >
                {w.icon ? <MuiIcon name={w.icon} sx={{ fontSize: 28, color: "primary.main" }} /> : w.mark}
              </Box>
              <Typography sx={{ fontSize: "1rem", fontWeight: 600, color: "#241512", mb: 0.5 }}>
                {w.title}
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", lineHeight: 1.55, color: "#5c524c" }}>
                {w.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </div>
    </section>
  );
}
