import bcrypt from 'bcrypt';
import { prisma } from '../src/config/database.js';


export const register = async(req:any, res:any) => {
    const {name, email, password} = req.body;
    const userExists = await prisma.user.findUnique({
  where: { email }
});

  const hashedPassword = await bcrypt.hash(password, 10);
 if(userExists != null) {return res.status(400).json({ message: "Sua mensagem aqui" });}

 const newUser = await prisma.user.create({
  data:{
        name,email,password:hashedPassword
  }
   
 });
 return res.status(201).json(newUser);

}