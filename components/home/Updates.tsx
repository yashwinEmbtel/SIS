import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import SmartLink from "@/components/SmartLink";
import { updates } from "@/data/home";

const TAGS = ["H-1B FY2027", "Work Visas", "Compliance"];

export default function Updates() {
  return (
    <section>
      <div className="sec" id="updates" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            gap: 2,
            mb: 4,
          }}
        >
          <Box>
            <div className="eyebrow">{updates.eyebrow}</div>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: "1.75rem", md: "2.15rem" }, fontWeight: 600, color: "#241512", mb: 1.25 }}
            >
              {updates.title}
            </Typography>
            <div className="rule" style={{ marginBottom: 0 }} />
          </Box>
          <Button
            component="a"
            href="/blog"
            variant="outlined"
            endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
            sx={{
              borderColor: "#d8c3ae",
              color: "#5c0a0a !important",
              borderRadius: "10px",
              px: 2.25,
              py: 1,
              fontSize: "0.85rem",
              fontWeight: 600,
              flexShrink: 0,
              "&:hover": {
                borderColor: "#5c0a0a",
                bgcolor: "#faf3e9",
                color: "#5c0a0a !important",
              },
            }}
          >
            {updates.allLabel.replace(" →", "")}
          </Button>
        </Box>

        <Box
          className="guides"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 2.5,
          }}
        >
          {updates.items.map((u, idx) => (
            <SmartLink key={u.title} href={u.href} style={{ textDecoration: "none", display: "flex" }}>
              <Paper
                elevation={0}
                className="guide"
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  width: "100%",
                  p: 3,
                  borderRadius: "18px",
                  border: "1px solid #e7ddd0",
                  bgcolor: "#ffffff",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 2.5,
                  boxShadow: "0 10px 26px rgba(60, 20, 10, 0.05)",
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
                    boxShadow: "0 18px 36px rgba(92, 10, 10, 0.1)",
                    "&::after": { transform: "scaleX(1)" },
                    "& .guide-arrow": { transform: "translateX(5px)" },
                  },
                }}
              >
                <Box>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#5c0a0a",
                        bgcolor: "#faf3e9",
                        px: 1.4,
                        py: 0.5,
                        borderRadius: "20px",
                        border: "1px solid #e7ddd0",
                      }}
                    >
                      {TAGS[idx] ?? "Guide"}
                    </Typography>
                    <ArticleOutlinedIcon sx={{ color: "#b8a391", fontSize: 20 }} />
                  </Box>
                  <Typography sx={{ fontSize: "1rem", fontWeight: 600, lineHeight: 1.5, color: "#241512" }}>
                    {u.title}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    pt: 1.75,
                    borderTop: "1px solid #f0e8de",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    color: "#5c0a0a",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                  }}
                >
                  <span>Read guide</span>
                  <ArrowForwardIcon
                    className="guide-arrow"
                    sx={{ fontSize: 16, transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1)" }}
                  />
                </Box>
              </Paper>
            </SmartLink>
          ))}
        </Box>
      </div>
    </section>
  );
}
