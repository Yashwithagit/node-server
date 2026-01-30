import crypto, { createCipheriv } from 'crypto'
const hash=crypto.createHash('sha256');
hash.update('password123')
// console.log(hash.digest('hex'))


// console.log(crypto.randomBytes(32).toString('hex'))


const algorithm='aes-256-cbc';
const key=crypto.randomBytes(32)
const iv=crypto.randomBytes(16)

const cipher=crypto.createCipheriv(algorithm,key,iv)
let encrypted=cipher.update("hello world my name is yashwitha","utf8",'hex')
encrypted+=cipher.final('hex')
console.log(encrypted)

const decipher=crypto.createDecipheriv(algorithm,key,iv)
let decrypted=decipher.update(encrypted,'hex',"utf8")
decrypted+=decipher.final('utf8')
console.log(decrypted)
