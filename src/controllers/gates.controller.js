import { asyncHandler } from "../utils/asyncHandler.js";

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


})

export { publicInfo, protectedProfile };