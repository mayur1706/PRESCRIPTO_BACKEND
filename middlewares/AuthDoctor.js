import jwt from 'jsonwebtoken';

const authDoctor = async (req, res, next) => {
  try {
    const { dtoken } = req.headers;

    if (!dtoken) {
      return res.json({ success: false, message: "Not authorized, login again" });
    }

    const decoded = jwt.verify(dtoken, process.env.JWT_SECRET);

    // ✅ Must be object, not string
    req.user = { id: decoded.id };

    next();
  } catch (error) {
    console.log("AuthDoctor Error:", error);
    res.json({ success: false, message: error.message });
  }
};

export default authDoctor;
