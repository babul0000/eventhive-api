import AppError from "../../utils/AppError";
import { signupRepo } from "./auth.repository";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { jwtSecret, jwtExpiresIn } from "../../config/env";

interface singupPayload {
    name: string,
    email: string,
    password: string,
    role?: string
}


const signup = async(payload : singupPayload) => {
const {name, email,  password} = payload;
const role = payload.role || 'attendee';

const user = await signupRepo.findUserByEmail(email);

if (user) {
  throw new AppError("email already exists", 409)

  }
const hashedPassword = await bcrypt.hash(password, 10)
console.log("Hashed Password:", hashedPassword);
const newUser = await signupRepo.createUser({
    name,
    email,
    password: hashedPassword,
    role
})
return newUser
  }

  const login =async (email: string, password: string) => {

const user = await signupRepo.findUserByEmail(email);

if (!user) {
    throw new AppError("Invalid email or password", 401);
}

const isPasswordMatched = await bcrypt.compare(password, user.password);

if (!isPasswordMatched) {
    throw new AppError("Invalid email or password", 401);
}


const payload = {
    id: user.id,
    role: user.role
};
const accessToken = jwt.sign(payload, jwtSecret, {
    expiresIn: "1d"
})
return {
    token: accessToken,
    user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
}
    }
  }


export const signupService = signup;
export const loginService = login;
