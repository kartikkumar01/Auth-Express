import BaseDto from "../../../common/dto/base.dto.js"
import Joi from "joi"

class RegisterDto extends BaseDto{
    static schema = Joi.object({
        firstname: Joi.string()
        .min(2)
        .max(50)
        .required(),

        lastname: Joi.string()
        .min(2)
        .max(50)
        .required(),

        email: Joi.string()
        .email({ tlds: { allow: false } })
        .lowercase()
        .trim()
        .required(),

        // “Password must be 8–30 characters long, contain at least one lowercase, one uppercase, one number, and one special character, and only use allowed characters.”
        password: Joi.string()
        .min(8)
        .max(30)
        .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])"))
        .required(),

        phone: Joi.string()
        .pattern(/^[6-9]\d{9}$/) // Indian phone format
        .required(),
    });
}

export default RegisterDto