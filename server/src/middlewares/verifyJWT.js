import config from "../config/config.js";
import AppError from "../utils/AppError.js";
import jwt from 'jsonwebtoken'
function verifyJWT(req,res,next){
   try{
      const authHeader=req.headers.authorization;
      if(!authHeader ){
        throw new AppError("No token provided",401)
      }

      const token =authHeader.split(" ")[1];

      const decoded=jwt.verify(token,config.JWT_SECRET)

      req.user=decoded;
      next()



   }catch(err){
    next(err)
   }

}
export default verifyJWT