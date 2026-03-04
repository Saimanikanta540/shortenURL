const User = require('../models/user')
const {setUser} = require('../services/auth')

async function userSignup(req,res){
    try {
        const {name,email,password} = req.body;
        
        // Validate input
        if (!name || !email || !password) {
            return res.status(400).render("signup", {error: "All fields are required"});
        }
        
        // Check if user already exists
        const existingUser = await User.findOne({email});
        if (existingUser) {
            return res.status(400).render("signup", {error: "Email already registered"});
        }
        
        // Create new user
        await User.create({
            name,
            email,
            password,
        });
        
        return res.redirect("/login");
    } catch (error) {
        console.error('Signup error:', error);
        return res.status(500).render("signup", {error: "An error occurred during signup"});
    }
}

async function userLogin(req,res){
    try {
        const {email,password} = req.body;
        
        // Validate input
        if (!email || !password) {
            return res.status(400).render("login", {error: "Email and password are required"});
        }
        
        const user = await User.findOne({email,password});
        if(!user){
            return res.status(401).render("login", {error:"Invalid email or password"});
        }
        
        const {v4: uuidv4} = await import('uuid');
        const sessionId = uuidv4();
        setUser(sessionId,user);
        res.cookie('uid',sessionId);
        return res.redirect("/");
    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).render("login", {error: "An error occurred during login"});
    }
}

module.exports={
    userSignup,
    userLogin
}