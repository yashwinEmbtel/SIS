"use client";

import { useState, type MouseEvent } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { whatWeDo } from "@/data/home";

type ViewMode = "both" | "do" | "dont";

export default function WhatWeDo() {
  const [mode, setMode] = useState<ViewMode>("both");

  const handleMode = (_event: MouseEvent<HTMLElement>, next: ViewMode | null) => {
    if (next) setMode(next);
  };

  return (
    <section>
      <div className="sec" id="what-we-do" style={{ paddingTop: 56, paddingBottom: 56 }}>
        {/* Header + Interactive Mode Switcher */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "flex-end" },
            justifyContent: "space-between",
            gap: 3,
            mb: 4,
          }}
        >
          <Box sx={{ maxWidth: 740 }}>
            <div className="eyebrow">{whatWeDo.eyebrow}</div>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: "1.75rem", md: "2.15rem" }, fontWeight: 600, color: "#241512", mb: 1.5 }}
            >
              {whatWeDo.title}
            </Typography>
            <div className="rule" />
            <Typography sx={{ color: "#4d4540", fontSize: "0.96rem", lineHeight: 1.75 }}>
              {whatWeDo.intro}
            </Typography>
          </Box>

          <ToggleButtonGroup
            value={mode}
            exclusive
            onChange={handleMode}
            aria-label="Filter scope"
            sx={{
              bgcolor: "#faf3e9",
              p: 0.5,
              borderRadius: "12px",
              border: "1px solid #e7ddd0",
              flexShrink: 0,
              flexWrap: "wrap",
              maxWidth: "100%",
              "& .MuiToggleButton-root": {
                border: 0,
                borderRadius: "9px !important",
                px: 2,
                py: 0.9,
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "#4d4540",
                textTransform: "none",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
                "&.Mui-selected": {
                  bgcolor: "#5c0a0a",
                  color: "#ffffff",
                  "&:hover": { bgcolor: "#7d1414" },
                },
              },
            }}
          >
            <ToggleButton value="both">Compare Both</ToggleButton>
            <ToggleButton value="do">We Do</ToggleButton>
            <ToggleButton value="dont">We Don&apos;t</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* Column Header Line */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: mode === "both" ? { xs: "1fr", md: "64px 1fr 1fr" } : { xs: "1fr", md: "64px 1fr" },
            gap: { xs: 1, md: 3 },
            py: 1.5,
            borderTop: "2px solid #241512",
            borderBottom: "1px solid #e7ddd0",
          }}
        >
          <Typography sx={{ display: { xs: "none", md: "block" }, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", color: "#8c7f77", textTransform: "uppercase" }}>
            No.
          </Typography>
          {(mode === "both" || mode === "do") && (
            <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.12em", color: "#14663a", textTransform: "uppercase" }}>
              {whatWeDo.doHeading} — {whatWeDo.doSubheading}
            </Typography>
          )}
          {(mode === "both" || mode === "dont") && (
            <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.12em", color: "#8a1c1c", textTransform: "uppercase" }}>
              {whatWeDo.dontHeading} — {whatWeDo.dontSubheading}
            </Typography>
          )}
        </Box>

        {/* Hairline Ledger Rows */}
        <Box className="wwd-card">
          {whatWeDo.rows.map((r, idx) => (
            <Box
              key={r.does}
              className="wwd-row"
              sx={{
                display: "grid",
                gridTemplateColumns: mode === "both" ? { xs: "1fr", md: "64px 1fr 1fr" } : { xs: "1fr", md: "64px 1fr" },
                gap: { xs: 1.5, md: 3 },
                py: 2.5,
                px: { xs: 1, md: 1.5 },
                borderBottom: "1px solid #e7ddd0",
                alignItems: "start",
                transition: "background-color 0.2s ease, padding-left 0.2s ease",
                "&:hover": {
                  bgcolor: "#fdfaf6",
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Lora", serif',
                  fontSize: "1.35rem",
                  fontWeight: 600,
                  color: "#c9b8a6",
                  lineHeight: 1.2,
                }}
              >
                0{idx + 1}
              </Typography>

              {(mode === "both" || mode === "do") && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.5,
                    pr: mode === "both" ? { md: 3 } : 0,
                    borderRight: mode === "both" ? { md: "1px solid #e7ddd0" } : "none",
                  }}
                >
                  <CheckCircleOutlinedIcon sx={{ color: "#1a7f37", fontSize: 20, mt: "2px", flexShrink: 0 }} />
                  <Typography sx={{ fontSize: "0.94rem", fontWeight: 500, lineHeight: 1.6, color: "#241512" }}>
                    {r.does}
                  </Typography>
                </Box>
              )}

              {(mode === "both" || mode === "dont") && (
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                  <HighlightOffIcon sx={{ color: "#b42318", fontSize: 20, mt: "2px", flexShrink: 0 }} />
                  <Typography sx={{ fontSize: "0.92rem", lineHeight: 1.6, color: "#5c524c" }}>
                    {r.doesnt}
                  </Typography>
                </Box>
              )}
            </Box>
          ))}
        </Box>

        {/* Clean Bottom Action Line */}
        <Box
          sx={{
            mt: 3.5,
            display: "flex",
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
          }}
        >
          <Typography sx={{ fontSize: "0.92rem", color: "#4d4540", lineHeight: 1.6 }}>
            {whatWeDo.closing}
          </Typography>
          <Button
            component="a"
            href="/contact"
            variant="contained"
            color="primary"
            startIcon={<CalendarMonthIcon sx={{ fontSize: 17 }} />}
            disableElevation
            sx={{
              flexShrink: 0,
              px: 2.5,
              py: 1.25,
              borderRadius: "10px",
              color: "#ffffff !important",
              whiteSpace: "nowrap",
              "&:hover": { color: "#ffffff !important" },
            }}
          >
            {whatWeDo.ctaLabel}
          </Button>
        </Box>
      </div>
    </section>
  );
}
