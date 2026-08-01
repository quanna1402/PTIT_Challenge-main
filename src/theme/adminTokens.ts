/**
 * Admin Design System Tokens
 * PICC Command Center — Production Admin Portal
 */

export const adminColors = {
  // Backgrounds
  bg: "#FBFDFF", // Nền trang admin sáng xanh ngả theo tone Main/Background
  surface: "#FFFFFF",
  surfaceMuted: "#F2F7FF", // Tông xám nhạt ngả xanh
  surfaceHover: "#E7F2FF",

  // Borders
  border: "#D5EDFF", // Viền xanh pastel nhẹ nhàng
  borderStrong: "#93CEFA",

  // Text
  text: "#111827",
  textSecondary: "#4B5362",
  textMuted: "#666E7D",
  textDisabled: "#B8B8B8",

  // Brand primary (admin) - Sử dụng Accent Blue làm màu chủ đạo cho Portal Admin
  primary: "#3882F1",
  primaryHover: "#2163DC",
  primaryLight: "#EBF6FF",
  primaryBorder: "#93CEFA",

  // Sidebar - Tone Xanh Dương Đậm Thanh Lịch (Navy)
  sidebar: "#163574",
  sidebarHover: "#184CB9",
  sidebarActive: "#3882F1",
  sidebarText: "#B8E1FF",
  sidebarTextActive: "#FFFFFF",
  sidebarBorder: "rgba(255,255,255,0.12)",

  // Topbar
  topbar: "#FFFFFF",
  topbarBorder: "#D5EDFF",

  // Semantic colors
  success: "#10B981",
  successBg: "#ECFDF5",
  successBorder: "#A7F3D0",

  warning: "#E7C36D",
  warningBg: "#FFFDF0",
  warningBorder: "#FDEDA7",

  danger: "#FF1F1F", 
  dangerBg: "#FFF2F8",
  dangerBorder: "#F6BFDB",

  info: "#3882F1",
  infoBg: "#EBF6FF",
  infoBorder: "#93CEFA",

  // Status badge colors
  status: {
    draft: { bg: "#F3F5F8", text: "#4B5362", border: "#D1D5DB" },
    submitted: { bg: "#EBF6FF", text: "#3882F1", border: "#93CEFA" },
    under_review: { bg: "#FFFDF0", text: "#C89F3E", border: "#FDEDA7" },
    needs_revision: { bg: "#FFFDF0", text: "#C89F3E", border: "#FDEDA7" },
    verified: { bg: "#ECFDF5", text: "#10B981", border: "#A7F3D0" },
    rejected: { bg: "#FFF2F8", text: "#FF1F1F", border: "#F6BFDB" },
    withdrawn: { bg: "#F8FAFC", text: "#666E7D", border: "#E2E8F0" },
  },
};

export const adminRadius = {
  input: "10px",
  button: "10px",
  card: "14px",
  cardLg: "18px",
  modal: "20px",
  sidebar: "0px",
};

export const adminShadow = {
  card: "0 1px 3px rgba(56, 130, 241, 0.08), 0 1px 2px rgba(56, 130, 241, 0.04)",
  cardHover: "0 4px 12px rgba(56, 130, 241, 0.15)",
  modal: "0 20px 60px rgba(17, 24, 39, 0.18)",
  topbar: "0 1px 0px #D5EDFF",
};

export const adminTypography = {
  pageTitle: {
    fontSize: "1.625rem",
    fontWeight: 700,
    letterSpacing: "-0.02em",
  },
  sectionTitle: {
    fontSize: "1.125rem",
    fontWeight: 650,
    letterSpacing: "-0.01em",
  },
  body: { fontSize: "0.9rem" },
  bodySmall: { fontSize: "0.825rem" },
  label: { fontSize: "0.8125rem", fontWeight: 600 },
  caption: { fontSize: "0.75rem" },
};
