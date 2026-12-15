import * as express from "express";
import * as path from "path";

const app = express();

app.set("views", __dirname);
app.set("view engine", "jade");

const backendUrl = "http://backend:3000";

app.get("/", async (req, res) => {
    const catData = await fetch(`${backendUrl}/cat_get`);
    const data = await catData.text();

    res.render("index.jade", {
        title: "KITTY Frontend",
        cat_url: data
    });
});

app.listen("/tmp/frontend.sock", () => {
    console.log("Frontend listening on Unix socket");
});