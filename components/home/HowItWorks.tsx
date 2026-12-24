"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import FolderCopyOutlinedIcon from "@mui/icons-material/FolderCopyOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import richText from "@/utils/richText";
import { howItWorks } from "@/data/home";

const STEP_ICONS = [
  ForumOutlinedIcon,
  EventAvailableOutlinedIcon,
  FolderCopyOutlinedIcon,
  SendOutlinedIcon,
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section>
      <div className="how" style={{ paddingTop: 64, paddingBottom: 64 }}>
        <div className="eyebrow">{howItWorks.eyebrow}</div>
        <Typography
          variant="h2"
          sx={{
            fontFamily: '"Lora", serif',
            fontWeight: 500,
            fontSize: { xs: "1.85rem", md: "2.45rem" },
            lineHeight: 1.15,
            color: "#241512",
            mb: 1.5,
          }}
        >
          {howItWorks.title}
        </Typography>
        <div className="rule" />

        {/* Connected 4-Step Interactive Timeline */}
        <Box sx={{ position: "relative", mt: 4.5, mb: 3 }}>
          {/* Horizontal Connector Line (desktop) */}
          <Box
            aria-hidden="true"
            sx={{
              display: { xs: "none", lg: "block" },
              position: "absolute",
              top: 28,
              left: "8%",
              right: "8%",
              height: "3px",
              bgcolor: "#e4d5c4",
              borderRadius: "4px",
              zIndex: 0,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                height: "100%",
                width: `${((activeStep + 1) / howItWorks.steps.length) * 100}%`,
                background: "linear-gradient(90deg, #5c0a0a, #b01f1f 60%, #d4a24c)",
                transition: "width 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </Box>

          <Box
            className="tl"
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
              gap: 2.5,
              m: "0 !important",
              position: "relative",
              zIndex: 1,
            }}
          >
            {howItWorks.steps.map((s, idx) => {
              const IconComp = STEP_ICONS[idx] ?? SendOutlinedIcon;
              const isActive = idx <= activeStep;
              const isCurrent = idx === activeStep;

              return (
                <Paper
                  key={s.number}
                  elevation={0}
                  className="step"
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  sx={{
                    p: 3,
                    borderRadius: "18px",
                    bgcolor: isCurrent ? "#ffffff" : "rgba(255,255,255,0.88)",
                    border: "1px solid",
                    borderColor: isCurrent ? "#9b1c1c" : "#e7ddd0",
                    boxShadow: isCurrent
                      ? "0 18px 40px rgba(92, 10, 10, 0.14)"
                      : "0 8px 22px rgba(60, 20, 10, 0.05)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    transition:
                      "transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s ease, border-color 0.25s ease, background-color 0.25s ease",
                    transform: isCurrent ? "translateY(-6px)" : "none",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      borderColor: "#9b1c1c",
                      bgcolor: "#ffffff",
                      boxShadow: "0 18px 40px rgba(92, 10, 10, 0.14)",
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2.25 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "14px",
                        display: "grid",
                        placeItems: "center",
                        bgcolor: isActive ? "primary.main" : "#faf3e9",
                        color: isActive ? "#ffffff" : "primary.main",
                        border: "1px solid",
                        borderColor: isActive ? "primary.main" : "#e7ddd0",
                        transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
                      }}
                    >
                      <IconComp sx={{ fontSize: 22 }} />
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: '"Lora", serif',
                        fontSize: "1.75rem",
                        fontWeight: 600,
                        lineHeight: 1,
                        color: isCurrent ? "primary.main" : "#cbb8a4",
                        transition: "color 0.25s ease",
                      }}
                    >
                      {s.number}
                    </Typography>
                  </Box>

                  <Typography sx={{ fontSize: "1.06rem", fontWeight: 600, color: "#241512", mb: 0.75 }}>
                    {s.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.86rem", lineHeight: 1.6, color: "#5c524c" }}>
                    {s.text}
                  </Typography>
                </Paper>
              );
            })}
          </Box>
        </Box>

        <Typography sx={{ mt: 2.5, fontSize: "0.84rem", color: "#4d4540" }}>
          {richText(howItWorks.note)}
        </Typography>
      </div>
    </section>
  );
}
