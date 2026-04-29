import {userModel, refreshTokenModel} from "./auth.model.js"
import * as token from "../../common/utils/token.js"
import ApiError from "../../common/utils/api-error.js"

const register = async (data) => {
    const user = await userModel.create(data);

    const userObject = user.toObject()
    
    return {
        userId : userObject._id
    }
}

const login = async (data) => {
    const email = data.email
    const password = data.password

    const user = await userModel.findOne({ email })

    if (!user) {
        throw ApiError.unauthorized('Invalid Email or Password')
    }

    if (user.password !== password) {
        throw ApiError.unauthorized('Invalid Email or Password')
    }

    //generate access token and refresh token
    const accessToken = token.generateAccessToken({
        userId: user._id.toString()
    })
    
    const refreshToken = token.generateRefreshToken({
        userId: user._id.toString()
    })

    const hashedRefreshToken = token.hashToken(refreshToken)

    //storing refresh token in db
    await refreshTokenModel.create({
        userId: user._id,
        token: hashedRefreshToken
    });

    return {
        userId : user._id,
        accessToken,
        refreshToken

    }
}

export {register, login}