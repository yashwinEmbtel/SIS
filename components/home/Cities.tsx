"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { cities } from "@/data/home";

const INITIAL_COUNT = 20;

export default function Cities() {
  const [showAll, setShowAll] = useState(false);
  const visibleCities = showAll ? cities.items : cities.items.slice(0, INITIAL_COUNT);

  return (
    <section>
      <div className="sec center" id="cities" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <div className="eyebrow">{cities.eyebrow}</div>
        <Typography
          variant="h2"
          sx={{ fontSize: { xs: "1.75rem", md: "2.15rem" }, fontWeight: 600, color: "#241512", mb: 1.25 }}
        >
          {cities.title}
        </Typography>
        <Typography
          sx={{ color: "text.secondary", fontSize: "0.94rem", maxWidth: 620, mx: "auto", mb: 3.5, lineHeight: 1.65 }}
        >
          Supporting individuals, families, and employers across Sacramento, the Bay Area, and Northern California — in person and remotely.
        </Typography>

        <Box
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: "20px",
            bgcolor: "#faf3e9",
            border: "1px solid #e7ddd0",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 1.15,
            }}
          >
            {visibleCities.map((c) => (
              <Box
                key={c}
                component="span"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.6,
                  px: 1.65,
                  py: 0.75,
                  borderRadius: "30px",
                  bgcolor: "#ffffff",
                  border: "1px solid #e7ddd0",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  color: "#3a332f",
                  boxShadow: "0 3px 10px rgba(60, 20, 10, 0.04)",
                  transition: "transform 0.2s cubic-bezier(0.22,1,0.36,1), border-color 0.2s ease, color 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    borderColor: "#5c0a0a",
                    color: "#5c0a0a",
                  },
                }}
              >
                <LocationOnOutlinedIcon sx={{ fontSize: 14, color: "#9b1c1c" }} />
                {c}
              </Box>
            ))}
          </Box>

          <Box sx={{ mt: 3 }}>
            <Button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              variant="outlined"
              endIcon={showAll ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              sx={{
                borderColor: "#d8c3ae",
                bgcolor: "#ffffff",
                color: "#5c0a0a",
                borderRadius: "30px",
                px: 2.5,
                py: 0.85,
                fontSize: "0.82rem",
                fontWeight: 600,
                "&:hover": {
                  borderColor: "#5c0a0a",
                  bgcolor: "#ffffff",
                },
              }}
            >
              {showAll ? "Show fewer cities" : `View all ${cities.items.length} service cities`}
            </Button>
          </Box>
        </Box>
      </div>
    </section>
  );
}
