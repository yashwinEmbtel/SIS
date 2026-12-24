"use client";

import { useState, type SyntheticEvent } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MuiIcon from "@/components/MuiIcon";
import { faq } from "@/data/home";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function Faq() {
  const [expanded, setExpanded] = useState<number | false>(0);

  const handleChange = (panel: number) => (_event: SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <section>
      <div className="sec faq" id="faq">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <Box className="faq-split">
          <Box className="faq-left">
            <div className="eyebrow">{faq.eyebrow}</div>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.75rem", md: "2.15rem" },
                fontWeight: 600,
                lineHeight: 1.15,
                color: "#241512",
                mb: 2,
                "& span": { color: "primary.main" },
              }}
            >
              {faq.title} <span>{faq.titleAccent}</span>
            </Typography>
            <Typography
              sx={{
                color: "text.secondary",
                fontSize: "0.95rem",
                lineHeight: 1.75,
                mb: "24px !important",
                maxWidth: 430,
              }}
            >
              {faq.subtitle}
            </Typography>
            <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap", mt: 1 }}>
              {faq.buttons.map((b) => (
                <Button
                  key={b.label}
                  component="a"
                  href={b.href}
                  startIcon={b.icon ? <MuiIcon name={b.icon} sx={{ fontSize: 17 }} /> : undefined}
                  variant="contained"
                  color={b.variant === "p" ? "primary" : "secondary"}
                  disableElevation
                  sx={{
                    px: 2.5,
                    py: 1.35,
                    fontSize: "0.875rem",
                    borderRadius: "10px",
                    color: "#ffffff !important",
                    boxShadow: "0 6px 16px rgba(92, 10, 10, 0.16)",
                    transition: "transform 0.18s ease, box-shadow 0.18s ease",
                    "&:hover": {
                      color: "#ffffff !important",
                      transform: "translateY(-2px)",
                      boxShadow: "0 10px 22px rgba(92, 10, 10, 0.24)",
                    },
                  }}
                >
                  {b.label}
                </Button>
              ))}
            </Stack>

            <Box
              sx={{
                mt: 4,
                borderRadius: "18px",
                overflow: "hidden",
                border: "1px solid #e7ddd0",
                boxShadow: "0 16px 36px rgba(60, 20, 10, 0.1)",
                bgcolor: "#faf3e9",
              }}
            >
              <img
                src="/images/card-work-visa.jpg"
                alt="Sacramento Immigration Services team consultation"
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectFit: "cover",
                }}
              />
            </Box>
          </Box>

          <Stack spacing={1.5} className="faq-list">
            {faq.items.map((f, idx) => {
              const isOpen = expanded === idx;
              return (
                <Accordion
                  key={f.q}
                  expanded={isOpen}
                  onChange={handleChange(idx)}
                  elevation={0}
                  disableGutters
                  sx={{
                    border: "1px solid",
                    borderColor: isOpen ? "primary.light" : "divider",
                    borderRadius: "14px !important",
                    bgcolor: isOpen ? "#fdfaf6" : "#ffffff",
                    transition: "border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease",
                    boxShadow: isOpen ? "0 8px 24px rgba(92, 10, 10, 0.08)" : "none",
                    "&::before": { display: "none" },
                    "& .MuiAccordion-heading::after": { content: "none", display: "none" },
                    "&:hover": {
                      borderColor: isOpen ? "primary.light" : "#d4b59e",
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
                    sx={{
                      px: 2.5,
                      py: 0.75,
                      "& .MuiAccordionSummary-content": { my: 1.25 },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        lineHeight: 1.45,
                        color: "#241512",
                      }}
                    >
                      {f.q}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2.5, pt: 0, pb: 2.25 }}>
                    <Typography
                      sx={{
                        fontSize: "0.875rem",
                        lineHeight: 1.7,
                        color: "#4d4540",
                      }}
                    >
                      {f.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              );
            })}
          </Stack>
        </Box>
      </div>
    </section>
  );
}
