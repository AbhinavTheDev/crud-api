import { asyncHandler } from "../utils/asyncHandler.js";
import { setupSupabase } from "../utils/supabase.js";

const supabase = await setupSupabase();

const signupUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password || email.trim() === '' || password.trim() === '' || typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({
            "error": "Empty/Missing fields.Kindly provide valid email and password to signup."
        });
    } else {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password
        });
        if (error) {
            return res.status(400).json({
                "error": "Error occurred while signing up."
            });
        }
        return res.status(201).json(data.user);
    }
})

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password || email.trim() === '' || password.trim() === '' || typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({
            "error": "Empty/Missing fields. Kindly provide valid email and password to login."
        });
    } else {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        })
        if (error) {
            return res.status(401).json({
                "error": "Invalid login credentials."
            });
        }
        return res.status(200).json({
            "access_token": data.session.access_token,
            "refresh_token": data.session.refresh_token
        });
    }
})

const logoutUser = asyncHandler(async (req, res) => {
    const { error } = await supabase.auth.signOut();

    if (!error) {
        return res.status(204).json({})
    }

    return res.status(500).json({
        "error": "Error occurred while logging out."
    })
})

export {
    signupUser,
    loginUser,
    logoutUser
}