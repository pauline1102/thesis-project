import express, {  Request, Response }  from "express"; 
//import { router } from "./route";
import cors from "cors";
import { deskRouter } from "./Routes/desk.route";
import { personRouter } from "./Routes/person.route";
import { placementRouter } from "./Routes/placement.route";
import { positionRouter } from "./Routes/position.route";
import { spaceRouter } from "./Routes/space.route";

import { placeholderRouter } from "./Routes/placeholder.route";
import { guestRouter } from "./Routes/guest.route";
import { userRouter } from "./Routes/login.route";
import { movingplansRouter } from "./Routes/movingplan.route";
import dotenv from 'dotenv';
import path from "path";


const app = express(); 
const PORT = 3000; 

const env = process.env.NODE_ENV || 'development'; 
dotenv.config({
  path: path.resolve(__dirname, `../../.env.${env}`)
});

app.use(express.json()); 
app.use(cors());

/**
 * Serve the portraits on {baseurl (e.g. http://localhost:3000/)} "public"
 * Since the portraits are saved in the subfolder "portraits", each portrait
 * can be found at the url http://localhost:3000/portraits/<image_file_name>
 */  
app.use(express.static('public'));

// Routes (Could be moved to folder /Routes for a more clean repo)
app.use("/desks", deskRouter);
app.use("/persons", personRouter);
app.use("/placements", placementRouter);
app.use("/positions", positionRouter);
app.use("/spaces", spaceRouter);
app.use("/placeholders", placeholderRouter);
app.use("/guests", guestRouter);
app.use("/login", userRouter);
app.use("/movingplans", movingplansRouter);

/**
 * "Catch all"-endpoint. If someone makes a request to an endpoint, we haven't defined,
 * they get this response. 
 * Source: https://expressjs.com/en/guide/migrating-5.html#path-syntax
 */
app.all("/*splat", (req, res) => {
  res.status(404).send("<div>404 Not Found</div>");
});

app.listen(PORT, () => {
    console.log(`${env} app listening on port: ${PORT}`); 
})

// Tester
app.get("/", (req, res) => {
    res.send("Hello World!"); 
    console.log("Reponse sent");
});
