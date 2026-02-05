import userModel from "../models/userModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


const registerUser = async (req, res)=>{
    try {
        const {username, email, password} = req.body;

        if(!username || !email || !password){
            return res.status(400).json({success: false, message: 'All fields are required'})
        }


        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const userData ={
            username,
            email,
            password: hashedPassword  

        }

        const newUser = new userModel(userData);
       const user = await newUser.save();

       const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'})

       res.json({success: true, token, user: {username: user.username}})

    }catch (error) {
        console.log(error);
        res.status(500).json({success: false, message: 'Registeration failed'})


        
    }
}

const loginUser = async (req, res)=>{
    try {
    const {email, password} = req.body;
    const user = await userModel.findOne({email});

    if(!user){
        return res.status(400).json({success: false, message: 'Invalid email or password'})
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(isMatch){
        const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'})
        return res.json({success: true, token,user:{username: user.username}})
    

    }else{
        return res.status(400).json({success: false, message: 'Invalid email or password'})
    }

} catch(error){
    console.log(error);
    res.status(500).json({success: false, message: 'Login failed'})
}
}
 const userCredits = async (req, res)=>{
    try {
        const {userId} = req.body;
        const user = await userModel.findById(userId)

        res.json({success: true, credits: user.credits, user : {username: user.username}})
    } catch(error){
        console.log(error.message);
        res.status(500).json({success: false, message: error.message})
    }
}
export {registerUser, loginUser, userCredits}