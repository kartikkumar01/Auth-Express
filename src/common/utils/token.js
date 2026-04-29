import jwt from "jsonwebtoken"
import crypto from "crypto";

const generateAccessToken = (payload) => {
    return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: "15m" // short expiry
    });
};

const generateRefreshToken = (payload) => {
    return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
        expiresIn: "1d" // long expiry
    });
};

const verifyAccessToken = (token) => {
    return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
};

const verifyRefreshToken = (token) => {
    return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
};

const hashToken = (token) => {
    return crypto.createHash("sha256").update(token).digest("hex");
};

export {
    generateRefreshToken, 
    generateAccessToken,    
    verifyAccessToken, 
    verifyRefreshToken,
    hashToken
}