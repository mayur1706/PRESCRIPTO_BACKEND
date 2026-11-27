import jwt from 'jsonwebtoken'

//admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.atoken;
    if (!authHeader) {
      return res.json({ success: false, message: "Not authorized login Again" });
    }

    const token_decode = jwt.verify(authHeader, process.env.JWT_SECRET);
    console.log("Decoded Token:", token_decode);  // 👈 YEH LINE ADD KARO

    if (token_decode.email !== process.env.ADMIN_EMAIL) {
      return res.json({ success: false, message: "Not authorized login Again" });
    }

    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};


export default authAdmin