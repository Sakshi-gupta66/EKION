import redis from "../../shared/redis/redis.js"

const protect = async (req, res, next) => {
    try {
        const sessiionID = req.cookies?.session
        if (!sessiionID) {
            return res.status(400).json({ message: "Unauthorized" });
        }
        const session = await redis.get(`session:${sessiionID}`);
        if (!session) {
            return res.status(400).json({ message: "session expired" });
        }
        req.user = JSON.parse(session);
        req.headers["x-user-id"] = req.user._id || req.user.id;
        next();


    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export default protect


