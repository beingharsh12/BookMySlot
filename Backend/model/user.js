import mongoose from 'mongoose'
import myMongo from 'mongoose' 

const schema = myMongo.Schema(
    { 
        name :{
             type:String , 
            required:true
        },
        mobileNumber :{ 
            type :String ,
            required:true
        },
        password:{required:true}  
    }
)



const model = mongoose.model('User',schema)

export default model 