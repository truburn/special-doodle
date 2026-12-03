import { style, globalStyle } from "@vanilla-extract/css";

globalStyle("html, body, #root", {
  margin: 0,
  padding: 0,
  width: "100vw",
  height: "100vh",
  overflow: "hidden",
});

globalStyle("#root", {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  justifyContent: "space-between",
});

export const header = style({});

export const nav = style({});

export const pageTitle = style({});

export const main = style({
  flex: 1,
  overflow: "auto",
});

export const footer = style({});
