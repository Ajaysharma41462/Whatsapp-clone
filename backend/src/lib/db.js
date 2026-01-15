import mongoo from 'mongoose'
const url = process.env.URL
export const Connectdb = async ()=>{
    try{
        const conn = await mongoo.connect(url)
        console.log(`mongoo connected ${url}`)
    }
    catch(error){
        console.log(`mongoo not connect ${error}`)
        process.exit(1) //failure means 1
    }
}