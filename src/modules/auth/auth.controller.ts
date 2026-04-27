import { Request, Response } from "express";
import { registerUser } from "./auth.service";

export const register = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;

    const user = await registerUser(name, email, password);

    res.status(201).json({
        success: true,
        message: "Register successful",
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
        }
    });
};