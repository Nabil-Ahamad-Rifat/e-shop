import User from"../models/user.model.js"


export const GetCurrentUser = async(req ,res)=>{
    try {
        const userId = req.userId;
        if(!userId){
            return res.status(400).json({message:"user not find "});
        }
        const user= await User.findById(userId);
        if(!user){
            return res.status(400).json({message:"User is not find"});
        }
        return res.status(200).json(user);
    } catch (error) {
        console.error('GetCurrentUser error', error);
        return res.status(500).json({ message: 'GetCurrentUser error' });
    }
}