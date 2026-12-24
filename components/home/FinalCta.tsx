import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ButtonRow from "@/components/ButtonRow";
import { site } from "@/data/site";
import { finalCta } from "@/data/home";

export default function FinalCta() {
  return (
    <section>
      <div className="sec" style={{ paddingTop: 14, paddingBottom: 56 }}>
        <Box
          className="final"
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "22px !important",
            background: "linear-gradient(135deg, #241512 0%, #4b110d 48%, #5c0a0a 100%) !important",
            p: { xs: 3.25, md: "44px 48px !important" },
            display: "grid !important",
            gridTemplateColumns: { xs: "1fr", lg: "1.25fr 0.75fr" },
            gap: { xs: 3.5, lg: 5 },
            alignItems: "center",
            boxShadow: "0 24px 52px rgba(36, 21, 18, 0.24)",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background: "radial-gradient(circle at 86% 18%, rgba(212, 162, 76, 0.22), transparent 52%)",
              pointerEvents: "none",
            },
          }}
        >
          {/* Left CTA Column */}
          <Box sx={{ position: "relative", zIndex: 1 }}>
            <Typography
              sx={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#e6be73",
                mb: 1,
              }}
            >
              Start Your Petition
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.75rem", md: "2.2rem" },
                fontWeight: 600,
                color: "#ffffff",
                lineHeight: 1.15,
                mb: 1.25,
              }}
            >
              {finalCta.title}
            </Typography>
            <Typography sx={{ fontSize: "0.95rem", color: "#f0d6d6", lineHeight: 1.7, mb: 3, maxWidth: 600 }}>
              {finalCta.text}
            </Typography>
            <Box className="final-btns" sx={{ "& a.cta.apply": { bgcolor: "#fff !important", color: "#5c0a0a !important" } }}>
              <ButtonRow buttons={finalCta.buttons} />
            </Box>
          </Box>

          {/* Right Contact Info Glass Card */}
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              p: 3,
              borderRadius: "18px",
              bgcolor: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              backdropFilter: "blur(8px)",
            }}
          >
            <Stack spacing={2.25}>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                <MailOutlinedIcon sx={{ color: "#e6be73", fontSize: 20, mt: "2px", flexShrink: 0 }} />
                <Box>
                  <Typography sx={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#e0c8c0" }}>
                    Email Us
                  </Typography>
                  <a
                    href={`mailto:${finalCta.email}`}
                    style={{ color: "#ffffff", fontSize: "0.9rem", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: "3px" }}
                  >
                    {finalCta.email}
                  </a>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, pt: 2, borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                <LocationOnOutlinedIcon sx={{ color: "#e6be73", fontSize: 20, mt: "2px", flexShrink: 0 }} />
                <Box>
                  <Typography sx={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#e0c8c0" }}>
                    Location
                  </Typography>
                  <Typography sx={{ fontSize: "0.9rem", color: "#ffffff", fontWeight: 500 }}>
                    Sacramento, CA ·{" "}
                    <a
                      href={site.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#e6be73", textDecoration: "underline", textUnderlineOffset: "3px" }}
                    >
                      {finalCta.directionsLabel}
                    </a>
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, pt: 2, borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                <VerifiedOutlinedIcon sx={{ color: "#e6be73", fontSize: 20, mt: "2px", flexShrink: 0 }} />
                <Box>
                  <Typography sx={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#e0c8c0" }}>
                    Consultation
                  </Typography>
                  <Typography sx={{ fontSize: "0.9rem", color: "#ffffff", fontWeight: 500 }}>
                    $100 detailed consultation (credited toward service)
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Box>
        </Box>
      </div>
    </section>
  );
}
