/**
 * Vercel Serverless Function entry point for the portfolio API.
 *
 * The Express application already mounts its routes under /api, so exporting
 * the app directly preserves the existing /api/healthz and /api/contact paths.
 * Do not call app.listen() in a serverless function.
 */
import app from "../artifacts/api-server/src/app";

export default app;
