import {register, login} from "./auth.service.js"
import ApiResponse from "../../common/utils/api-response.js"

const registerHandler = async (req, res) => {
    try{
        const user = await register(req.body)

        if(user){
            ApiResponse.created(res, 'User registerd sucessfully', user)
        }
    }catch(error){
        ApiResponse.failedToCreate(res, `${error.message}`)
    }
}

const loginHandler = async (req, res) => {
    try{
        const data = await login(req.body)
        if(data){
            ApiResponse.ok(res, "User Authenticated", data)
        }
    }catch(error){
        ApiResponse.authenticationFailure(res, 'Authentication Failed', error.message)
    }
}

export {registerHandler, loginHandler}