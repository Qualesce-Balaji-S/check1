import express from "express"

const app = express();
const PORT = process.env.PORT ?? 8080

app.get("/", (req, res) => {
    return res.status(200).json({status: true, message: "You can access me now with V2!"});
})

app.listen(PORT, () => {
    console.log(`Server is running on PORT number ${PORT}`);
})