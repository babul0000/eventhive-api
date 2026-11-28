import dotenv from "dotenv"

dotenv.config()
 if (!process.env.DATABASE_URL) {
throw new Error("invalid database url")
}

if (!process.env.JWT_SECRET) {
throw new Error("invalid jwt secret")
}
if (!process.env.JWT_EXPIRES_IN) {
throw new Error("seassion limit is expried")
}

export const port = Number(process.env.PORT);

if(Number.isNaN(port)){
throw new Error("invalid port")
}
if (port <= 0) {
throw new Error("invalid port")
}

export const database = process.env.DATABASE_URL;
// export const port = Number(process.env.PORT);
export const jwtSecret = process.env.JWT_SECRET;

export const jwtExpiresIn = process.env.JWT_EXPIRES_IN;
