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

const app = express(); 
const PORT = 3000; 

app.use(express.json()); 
app.use(cors());

// Routes (Could be moved to folder /Routes for a more clean repo)
app.use("/desks", deskRouter);
app.use("/persons", personRouter);
app.use("/placements", placementRouter);
app.use("/positions", positionRouter);
app.use("/spaces", spaceRouter);
app.use("/placeholders", placeholderRouter);
app.use("/guests", guestRouter);


app.listen(PORT, () => {
    console.log("Example app listening on port", PORT); 
})

// Tester
app.get("/", (req, res) => {
    res.send("Hello World!"); 
    console.log("Reponse sent");
});
