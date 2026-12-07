/**
 * Vercel Serverless Function entry point for the portfolio API.
 *
 * The portfolio build runs the API workspace build first, which emits this
 * reusable Express app bundle. Importing the bundle avoids asking Vercel's
 * TypeScript emitter to compile the API workspace's source import graph.
 */
import app from "../../api-server/dist/app.mjs";

export default app;
