import jwt from 'jsonwebtoken'

 const userAuth = async (req, res, next)=>{
   const {token} = req.headers;

   if(!token){
    return res.json({success: false, message: 'No token, authorization denied'})
   }

   try {
    const tokendecode = jwt.verify(token, process.env.JWT_SECRET);

    if(tokendecode.id){
        req.body.userId = tokendecode.id;
    }else{
        return res.json({success: false, message: 'Invalid token'})
    }
    next();
   } catch(error){
     res.json({success: false, message: 'Invalid token'})
   }
 }

 export default userAuth;