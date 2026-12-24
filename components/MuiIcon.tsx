"use client";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import LuggageOutlinedIcon from "@mui/icons-material/LuggageOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import PublicIcon from "@mui/icons-material/Public";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import type { SxProps, Theme } from "@mui/material/styles";
import type { MuiIconName } from "@/types/home";

export default function MuiIcon({ name, sx }: { name: MuiIconName; sx?: SxProps<Theme> }) {
  const baseSx: SxProps<Theme> = { fontSize: 18, flexShrink: 0, ...sx };
  switch (name) {
    case "calendar":
      return <CalendarMonthIcon sx={baseSx} />;
    case "mail":
      return <MailOutlinedIcon sx={baseSx} />;
    case "phone":
      return <PhoneIcon sx={baseSx} />;
    case "whatsapp":
      return <WhatsAppIcon sx={baseSx} />;
    case "work":
      return <WorkOutlineOutlinedIcon sx={baseSx} />;
    case "greencard":
      return <BadgeOutlinedIcon sx={baseSx} />;
    case "temporary":
      return <LuggageOutlinedIcon sx={baseSx} />;
    case "other":
      return <FavoriteBorderIcon sx={baseSx} />;
    case "employer":
      return <BusinessOutlinedIcon sx={baseSx} />;
    case "global":
      return <PublicIcon sx={baseSx} />;
    case "citizenship":
      return <FlagOutlinedIcon sx={baseSx} />;
    case "countries":
      return <FlightTakeoffIcon sx={baseSx} />;
    case "laptop":
      return <LaptopMacIcon sx={baseSx} />;
    case "document":
      return <DescriptionOutlinedIcon sx={baseSx} />;
  }
}
