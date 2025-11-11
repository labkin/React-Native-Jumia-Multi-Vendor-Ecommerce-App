import express from "express"
import App from "./Services/ExpressApp"
import Dbcon from "./Services/Database"
import { PORT } from "./config/"

const StartServer = async ()=>{
    const app = express()

    await Dbcon();
    await App(app)

    app.listen(PORT, ()=>{
        console.log(`new connection received from port ${PORT}`)
    })
}


StartServer()