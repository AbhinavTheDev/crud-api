import { asyncHandler } from "../utils/asyncHandler.js";

const publicInfo = asyncHandler(async (req, res) => {
    return res.status(200).json({
        "message": "Welcome stranger! This is info is public."
    })
})

const protectedProfile = asyncHandler(async (req, res) => {
    const user = req.user;

    return res.status(200).json({
        "id": user.id,
        "email": user.email,
        "created_at": user.created_at
    })
})

const protectedDashboard = asyncHandler(async (req, res) => {
    const user = req.user;
    return res.status(200).json()
})

export { publicInfo, protectedProfile, protectedDashboard };