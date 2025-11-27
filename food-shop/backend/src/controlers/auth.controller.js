import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import gentoken from "../uitls/token.js";
import { sendotp } from "../uitls/mail.js";

//===================SIGNUP CONTROLLER==================//
export const signUP = async (req, res) => {
  try {
    const { fullName, email, password, mobile, role } = req.body;

    let existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }
    if (!password || password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }
    if (!mobile || mobile.length !== 11) {
      return res
        .status(400)
        .json({ message: "Mobile number must be 11 digits long" });
    }
    const hashpassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullName,
      email,
      password: hashpassword,
      mobile,
      role,
    });
    const token = await gentoken(newUser._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    // also return token in response body so frontend can store it (e.g. localStorage) if cookies are blocked
    res.status(201).json({ message: `User created successfully: ${newUser.fullName}`, token });
  } catch (error) {
    res
      .status(500)
      .json({ message: `signup error: ${error.message || error}` });
  }
};

//===================SIGN-IN CONTROLLER==================//
export const signIN = async (req, res) => {
  try {
    const { email, password } = req.body;

    const foundUser = await User.findOne({ email });
    if (!foundUser) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const isMatch = await bcrypt.compare(password, foundUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

  const token = await gentoken(foundUser._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    // return token in response body to support clients that prefer storing token in Authorization header
    res.status(200).json({
      message: `User logged in successfully: ${foundUser.fullName}`,
      user: foundUser,
      token,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: `signIN error: ${error.message || error}` });
  }
};

//===================SIGN-out CONTROLLER==================//
export const signout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Signed out successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: `signOut Error: ${error.message || error}` });
  }
};
//=================== sent otp========================//
export const sentotp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "user not found" });
    }
    // genetate otp
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
  const otpExapiry = new Date(Date.now() + 5 * 60 * 1000);
  user.reset = otp;
  user.otoExpiry = otpExapiry;
    await user.save();
    // send otp to email
    await sendotp(email, otp);
    res.status(200).json({ message: `otp sent to ${email}` });
  } catch (error) {
    res
      .status(500)
      .json({ message: `Sent otp Error: ${error.message || error}` });
  }
};

// ======================verify otp=======================

export const verifyotp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.reset != otp || !user.otoExpiry || user.otoExpiry < Date.now()) {
      return res.status(400).json({ message: "invalid otp or expired" });
    }
    user.isotpverified = true;
    user.otoExpiry = undefined;
    user.reset = undefined;
    await user.save();
    res.status(200).json({ message: "otp verified successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: `Verification  Error: ${error.message || error}` });
  }
};

// ======================verify otp=======================
export const resetpasword = async (req,res) => {
  try {
    const { email, newpassword, password } = req.body;
    const newPass = newpassword || password;
    if (!newPass) {
      return res.status(400).json({ message: "new password is required" });
    }
    const user = await User.findOne({ email });
    if (!user || !user.isotpverified) {
      return res.status(400).json({ message: "user not found or otp not verified" });
    }
    const hashedpassword = await bcrypt.hash(newPass, 10);
    user.password = hashedpassword;
    user.isotpverified = false;
    user.reset = undefined;
    user.otoExpiry = undefined;
    await user.save();
    res.status(200).json({ message: "password reset successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: `reset error : ${error.message || error}` });
  }
};
//==================== google auth ==================//
export const googleAuth = async (req, res) => {
  try {
    const { fullName, email, mobile } = req.body;
    let user = await User.findOne({ email });

    if (!user) {
      // create a user for Google auth with sensible defaults for required fields
      // generate a random password (hashed) because password is required by schema
      const randomPass = Math.random().toString(36).slice(-12);
      const hashed = await bcrypt.hash(randomPass, 10);
      // Provide a placeholder mobile that satisfies schema validation.
      // The user can update this later via profile or password reset flows.
      user = await User.create({
        fullName: fullName || email.split('@')[0],
        email,
        mobile: mobile || '00000000000',
        password: hashed,
      });
    }

    const token = await gentoken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    // return the user object (without password) and token
    const userToReturn = await User.findById(user._id).select("-password");
    return res.status(200).json({ message: "Google auth successful", user: userToReturn, token });
  } catch (error) {
    res.status(500).json({ message: `google auth error : ${error.message || error}` });
  }
};