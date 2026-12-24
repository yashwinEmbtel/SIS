import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import richText from "@/utils/richText";
import { expertLetters } from "@/data/home";

const PILLARS = [
  {
    icon: SchoolOutlinedIcon,
    title: "Independent Peer Review",
    desc: "Professors & industry leaders review your record objectively.",
  },
  {
    icon: FactCheckOutlinedIcon,
    title: "Zero Boilerplate Templates",
    desc: "Every evaluation is tailored to your measurable field impact.",
  },
  {
    icon: WorkspacePremiumOutlinedIcon,
    title: "EB-1A · O-1 · EB-2 NIW",
    desc: "Structured to align with USCIS extraordinary ability criteria.",
  },
];

const HIGHLIGHTS = [
  "Matched by exact specialization & academic/industry credentials",
  "Independent evaluation with zero pre-written templates",
];

export default function ExpertLetters() {
  return (
    <section>
      <div className="sec" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.1fr 0.9fr" },
            gap: { xs: 4, lg: 6 },
            alignItems: "stretch",
          }}
        >
          {/* Left Editorial Column */}
          <Box
            className="sis-reveal sis-from-left"
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              py: { lg: 0.5 },
            }}
          >
            <Box>
              <div className="eyebrow">{expertLetters.eyebrow}</div>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "1.75rem", md: "2.25rem" },
                  fontWeight: 600,
                  lineHeight: 1.15,
                  color: "#241512",
                  mb: 1.5,
                }}
              >
                {expertLetters.title}
              </Typography>
              <div className="rule" />

              <Typography
                sx={{
                  fontSize: "0.98rem",
                  lineHeight: 1.78,
                  color: "#3a332f",
                  mb: 2.75,
                }}
              >
                {richText(expertLetters.text)}
              </Typography>

              <Stack spacing={1.25} sx={{ mb: 3.5 }}>
                {HIGHLIGHTS.map((item) => (
                  <Box key={item} sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                    <CheckCircleOutlinedIcon sx={{ color: "primary.main", fontSize: 19, flexShrink: 0 }} />
                    <Typography sx={{ fontSize: "0.9rem", fontWeight: 500, color: "#241512" }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>

            <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap" }}>
              {expertLetters.buttons.map((b) => (
                <Button
                  key={b.label}
                  component="a"
                  href={b.href}
                  variant="contained"
                  color="secondary"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  disableElevation
                  sx={{
                    px: 2.35,
                    py: 1.25,
                    borderRadius: "10px",
                    fontSize: "0.86rem",
                    color: "#ffffff !important",
                    "&:hover": {
                      bgcolor: "#5c0a0a",
                      color: "#ffffff !important",
                    },
                  }}
                >
                  {b.label.replace(" →", "")}
                </Button>
              ))}
            </Stack>
          </Box>

          {/* Right Highlight Panel */}
          <Box
            className="sis-reveal sis-from-right"
            sx={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "22px",
              background: "linear-gradient(145deg, #241512 0%, #4b110d 55%, #5c0a0a 100%)",
              p: { xs: 3, md: 4 },
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 22px 48px rgba(36, 21, 18, 0.22)",
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background: "radial-gradient(circle at 90% 12%, rgba(212, 162, 76, 0.22), transparent 52%)",
                pointerEvents: "none",
              },
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography
                className="stat-val"
                sx={{
                  fontFamily: '"Lora", serif',
                  fontSize: { xs: "2.75rem", md: "3.25rem" },
                  fontWeight: 600,
                  lineHeight: 1,
                  color: "#e6be73",
                  mb: 0.75,
                }}
              >
                350+
              </Typography>
              <Typography sx={{ fontSize: "0.92rem", fontWeight: 500, color: "#f5e6e0", mb: 3 }}>
                Independent University Professors &amp; Industry Experts
              </Typography>

              <Stack spacing={0}>
                {PILLARS.map((p, idx) => {
                  const IconComp = p.icon;
                  return (
                    <Box
                      key={p.title}
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.75,
                        py: 2,
                        borderTop: "1px solid rgba(255,255,255,0.14)",
                        borderBottom: idx === PILLARS.length - 1 ? "1px solid rgba(255,255,255,0.14)" : "none",
                        transition: "transform 0.2s ease",
                        "&:hover": { transform: "translateX(4px)" },
                      }}
                    >
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: "10px",
                          bgcolor: "rgba(255,255,255,0.1)",
                          display: "grid",
                          placeItems: "center",
                          color: "#e6be73",
                          flexShrink: 0,
                        }}
                      >
                        <IconComp sx={{ fontSize: 20 }} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: "0.92rem", fontWeight: 600, color: "#ffffff", mb: 0.25 }}>
                          {p.title}
                        </Typography>
                        <Typography sx={{ fontSize: "0.8rem", color: "#e0c8c0", lineHeight: 1.5 }}>
                          {p.desc}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Stack>
            </Box>
          </Box>
        </Box>
      </div>
    </section>
  );
}
