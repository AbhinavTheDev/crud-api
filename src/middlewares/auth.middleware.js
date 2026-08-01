import { asyncHandler } from "../utils/asyncHandler.js";
import { setupSupabase } from "../utils/supabase.js";

const supabase = await setupSupabase();

export const verifyJWT = asyncHandler(async (req, res, next) => {
    try {
        const token = req.header("Authorization")?.slice(7).trim();

        if (!token) {
            return res.status(401).json({
                "error": "Access token required."
            })
        }
        const { data: { user } } = await supabase.auth.getUser(token);

        if (!user) {
            return res.status(401).json({
                "error": "Invalid or expired token."
            })
        }

        req.user = user;
        next();
    } catch (error) {
        throw new Error("Error verifying JWT: " + error.message);
    }
})