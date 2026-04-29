import Joi from "joi";

//one time standarization of the response from the joi validation
class BaseDto {
    static schema = Joi.object({})

    static validate(data) {
        const {error, value} = this.schema.validate(data, {
            stripUnknown : true,
            abortEarly : false
        })

        if(error) {
            const errors = error.details.map(detail => detail.message)
            return {error : errors, value : null}
        }

        return {error : null, value}
    }
}

export default BaseDto