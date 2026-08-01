import { asyncHandler } from "../utils/asyncHandler.js";
import { setupSupabase } from "../utils/supabase.js";

const supabase = await setupSupabase();

const publicInfo = asyncHandler(async (req, res) => {
    return res.status(200).json({
        "message": "Welcome stranger! This is info is public."
    })
})

const protectedProfile = asyncHandler(async (req, res) => {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
        return res.status(401).json({
            "error": "Access token required."
        })
    }

    const { data: { user } } = await supabase.auth.getUser(token);

    if (user != null) {
        return res.status(200).json({
            "id": user.id,
            "email": user.email,
            "created_at": user.created_at
        })
    }

    return res.status(401).json({
        "error": "Invalid or expired token."
    })
})

export { publicInfo, protectedProfile };