import { NextFunction, Request, Response } from "express";
import { loginService, signupService } from "./auth.service";



const signupUser = async(req : Request, res: Response, next: NextFunction) => {
    try {
const result = await signupService(req.body)

res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: result,

})
    } catch (error) {
console.log(error);
next(error)
    }
}

const loginUser = async(req: Request, res: Response, next: NextFunction) => {
try {
    const {email, password} = req.body;
    const result = await loginService(email, password);

res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
} catch (error) {
next(error)
}
}

export const signup = signupUser;
export const login = loginUser;
