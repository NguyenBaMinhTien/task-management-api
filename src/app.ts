import express from "express";
import authRoutes from "./modules/auth/auth.route";
const app = express();

app.use(express.json());

app.get("/api/health", (_, res) => {
    res.status(200).json({
        success: true,
        message: "Server Running",
    });
});

app.use("/api/auth", authRoutes);

export default app;