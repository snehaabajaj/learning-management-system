 import jwt from "jsonwebtoken"
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("FATAL EXCEPTION: JWT_SECRET environment variable is missing.");
export const genToken= async(userId)=>{
try {
   let token= jwt.sign({userId} , JWT_SECRET , {expiresIn:"7d"})
   return token
} catch (error) {
    console.log("token error")
}


}
