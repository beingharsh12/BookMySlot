import myMongo from 'mongoose'

const schema = myMongo.schema({  
        name :{
             type:String , 
            required:true
        },
        mobileNumber :{ 
            type :String ,
            required:true, 
        },
        password:{required:true} 
})



const model = myMongo.model("BusinessOwner",schema )

export default collection