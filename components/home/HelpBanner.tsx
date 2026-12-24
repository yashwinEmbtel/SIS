"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import MuiIcon from "@/components/MuiIcon";
import { helpBanner } from "@/data/home";

export default function HelpBanner() {
  return (
    <section>
      <div className="sec" style={{ paddingTop: 28, paddingBottom: 28 }}>
        <Box
          className="sis-reveal"
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "20px",
            background: "linear-gradient(125deg, #241512 0%, #3d1410 55%, #5c0a0a 100%)",
            p: { xs: 3, md: "34px 40px" },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: 3,
            boxShadow: "0 20px 44px rgba(36, 21, 18, 0.22)",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 88% 45%, rgba(212, 162, 76, 0.22), transparent 52%)",
              pointerEvents: "none",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: "3px",
              background: "linear-gradient(90deg, #9b1c1c, #d4a24c, #9b1c1c)",
            },
          }}
        >
          <Box sx={{ position: "relative", zIndex: 1, maxWidth: 620 }}>
            <Typography
              sx={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#e6be73",
                mb: 0.75,
              }}
            >
              Personalized Guidance
            </Typography>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: "1.3rem", md: "1.55rem" },
                fontWeight: 600,
                color: "#ffffff",
                lineHeight: 1.25,
                mb: 0.75,
              }}
            >
              {helpBanner.title}
            </Typography>
            <Typography sx={{ fontSize: "0.88rem", color: "#e8d6d0", lineHeight: 1.6 }}>
              Tell us your goal and current status — we&apos;ll explain your options plainly and list the exact documents you&apos;ll need.
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={1.5}
            useFlexGap
            sx={{ position: "relative", zIndex: 1, flexWrap: "wrap", flexShrink: 0 }}
          >
            {helpBanner.buttons.map((b) => {
              const isWa = b.variant === "wa";
              return (
                <Button
                  key={b.label}
                  component="a"
                  href={b.href}
                  target={isWa ? "_blank" : undefined}
                  rel={isWa ? "noopener noreferrer" : undefined}
                  variant="contained"
                  startIcon={b.icon ? <MuiIcon name={b.icon} sx={{ fontSize: 17 }} /> : undefined}
                  disableElevation
                  sx={{
                    px: 2.5,
                    py: 1.35,
                    borderRadius: "11px",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    bgcolor: isWa ? "#1fa855" : "#ffffff",
                    color: isWa ? "#ffffff !important" : "#5c0a0a !important",
                    boxShadow: isWa
                      ? "0 8px 20px rgba(31, 168, 85, 0.32)"
                      : "0 8px 20px rgba(0, 0, 0, 0.2)",
                    "&:hover": {
                      bgcolor: isWa ? "#178e46" : "#faf3e9",
                      color: isWa ? "#ffffff !important" : "#5c0a0a !important",
                    },
                  }}
                >
                  {b.label}
                </Button>
              );
            })}
          </Stack>
        </Box>
      </div>
    </section>
  );
}
