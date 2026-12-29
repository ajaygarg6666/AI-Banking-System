import express, { Router, Request, Response } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const router: Router = express.Router();

function signToken(user: any) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  );
}

// ==============================
// 🟢 GOOGLE AUTH ROUTES
// ==============================

const isGoogleOAuthConfigured = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
);

// Step 1: Redirect user to Google OAuth
router.get("/google", (req: Request, res: Response, next) => {
  if (!isGoogleOAuthConfigured) {
    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
    return res.redirect(`${frontendUrl}/login?error=oauth_not_configured`);
  }
  return passport.authenticate("google", { scope: ["profile", "email"] })(req, res, next);
});

// Step 2: Google redirects to callback
router.get(
  "/google/callback",
  (req: Request, res: Response, next) => {
    if (!isGoogleOAuthConfigured) {
      const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
      return res.redirect(`${frontendUrl}/login?error=oauth_not_configured`);
    }
    return passport.authenticate("google", { session: false, failureRedirect: "/login" })(req, res, next);
  },
  (req: Request, res: Response) => {
    const user = req.user as any;
    const token = signToken(user);
    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
    res.redirect(`${frontendUrl}/oauth?token=${token}`);
  }
);

// ==============================
// 🟣 GITHUB AUTH ROUTES
// ==============================
// GitHub OAuth removed — using Google only

// ==============================
// 🚪 LOGOUT (optional since JWT is stateless)
// ==============================
router.get("/logout", (_req: Request, res: Response) => {
  res.redirect(`${process.env.FRONTEND_URL}/login`);
});

export default router;
