import ApiResponse from "../utils/api-response.js"

const validate = (DtoClass) => {
    return (req, res, next) => {
        const {error, value} = DtoClass.validate(req.body)

        if(error){
            ApiResponse.validationFailure(res, 'Validation Failure', error)
        }

        req.body = value
        next()
    }
}

export default validate