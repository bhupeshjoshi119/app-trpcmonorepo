import {db, eq} from '@repo/database';
import {usersTable} from '@repo/database/models/user'
import { type createUserWithEmailAndPasswordInputType,createUserWithEmailAndPasswordInput } from "./model";
import { randomBytes,createHmac } from "crypto"
import bcrypt from "bcryptjs"


class UserService{


  private async getUserByEmail(email: string) {
  const result = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email))

  if (!result || result.length === 0) return null

  return result[0]  
}


  public async createUserWithEmailAndPassword(payload:createUserWithEmailAndPasswordInputType){
    const {fullName,email, password}=await createUserWithEmailAndPasswordInput.parseAsync(payload)

    // check if user already exists
  const existingUser = await this.getUserByEmail(email)
  if (existingUser) {
    throw new Error(
      `User with this ${email} already exists`,
    )
  }
  const salt=randomBytes(16).toString('hex')
  const hash=createHmac('sha256',salt).update(password).digest('hex')
   
  const userInsertResult=await db.insert(usersTable).values({email,fullName,password:hash,salt}).returning({
    id:usersTable.id
  })

  if(!userInsertResult || userInsertResult.length===0 ){
    throw new Error(`something went wrong with user`)
  }

  return {
    id:userInsertResult[0]?.id
  }

  }

  public async signInWithEmailAndPassword(email: string, password: string) {
    const user = await this.getUserByEmail(email)
    if (!user) {
      throw new Error("Invalid email or password")
    }

    const hash = createHmac('sha256', user.salt!).update(password).digest('hex')
    if (hash !== user.password) {
      throw new Error("Invalid email or password")
    }

    return { id: user.id }
  }
}

export default UserService;