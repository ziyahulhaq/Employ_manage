import User from "./models/user"
import bcrypt from 'bcrypt'

const userRegister = async () => {
    try {
        const hashPassword = await bcrypt.hash("admin" , 10)
        const newUser = new User({
            name:"admin",
            email:"admin@gmail.com",
            Password:hashPassword,
            role:"admin"
        })
        await newUser.save()
    }catch(err){
console.log(err);

    }
}
userRegister()