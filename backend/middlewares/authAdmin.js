import jwt from 'jsonwebtoken'
import adminModel from '../models/adminModel.js'


//admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    const { atoken } = req.headers;

    if (!atoken) {
      return res.status(401).json({ success: false, message: "Not authorized. Login again." });
    }

    const decoded = jwt.verify(atoken, process.env.JWT_SECRET);

    // decoded should contain admin ID
    const admin = await adminModel.findById(decoded.id).select("-password");
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid token. Admin not found." });
    }

    // You can attach admin to the request if needed later
    req.admin = admin;

    next();
  } catch (error) {
    console.error("Admin auth error:", error);
    return res.status(401).json({ success: false, message: "Invalid or expired token." });
  }
};




export default authAdmin;