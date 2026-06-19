const express = require('express');
const app = express();
app.get("/", (req, res) => {
  res.json(
    [
        {
            id: 1,
            name: "John Doe",
            salary: 50000
        },
         {
            id: 2,
            name: "Ronaldo",
            salary: 1000000
        },
         {
            id: 3,
            name: "Messi",
            salary: 60000
        },
         {
            id: 4,
            name: "Neymar",
            salary: 30000
        },
    ]
  )
})
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});