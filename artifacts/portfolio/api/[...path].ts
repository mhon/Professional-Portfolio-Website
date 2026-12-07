/**
 * Vercel Serverless Function entry point for the portfolio API.
 *
 * This file lives inside the Vercel project root (artifacts/portfolio).
 * The shared Express app mounts its endpoints under /api and is exported
 * directly so Vercel can invoke it without starting a long-lived listener.
 */
import app from "../../api-server/src/app.js";

export default app;
