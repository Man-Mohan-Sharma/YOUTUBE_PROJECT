// promise method

const asyncHandler = (requestHandler) =>{
    (req,res,next) => {
        Promise.resolve(requestHandler(req,res,next))
        .catch((err) => next(err))
    }
}




export {asyncHandler}




// const asyncHandler = () => {}
// const asyncHandler = (func) => () =>{}
// const asyncHandler = (func) => { async () => {}}  HIGHER ORDER FUNCTION




/*
//---------------------try catch method---------------------
const asyncHandler = (fn) => async (req,res,next) =>{
    try {
        await fn(req,res,next);
    } catch (error) {
        res.send(error.code || 500).json(
            {
                success: false,
                message: error.message
            }
        )
    }
}
*/