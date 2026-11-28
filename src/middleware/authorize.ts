import { NextFunction, Request, Response } from "express"


const authorize = (role: string) => {
return (req: Request, res: Response, next: NextFunction) => {
if (!req.user) {
    return res.status(401).json({
        success: false,
        message: "please login first"
    })
}

if (req.user.role !== role) {
   return res.status(403).json({
      success: false,
      message: "Forbidden Unauthorized",

    });

}
next()
}
}

export default authorize;
