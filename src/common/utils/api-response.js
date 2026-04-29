class ApiResponse {
    static ok (res, message, data = null){
        return res.status(200).json({
            success : true,
            message,
            data
        })
    }
    
    static created (res, message, data = null){
        return res.status(201).json({
            success : true,
            message,
            data
        })
    }

    //failed to create
    static failedToCreate (res, message, data = null){
        return res.status(400).json({
            success : false,
            message,
            data
        })
    }
    
    static noContent (res) {
        return res.status(204).send()
    }
    
    static validationFailure(res, message, data = null){
        return res.status(500).json({
            success : false,
            message,
            data
        })
    }

    static authenticationFailure(res, message, data = null){
        return res.status(401).json({
            success : false,
            message,
            data
        })
    }
}

export default ApiResponse