/// <reference types="@sites/kit/env" />
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/geist-mono";
import "./styles/tokens.css";
import "@sites/kit/base.css";
import { startPage } from "@sites/kit";
import { PAGES } from "./pages.ts";

startPage(PAGES);
