const express = require("express");
const cors = require("cors")
const app = express();
const port = 3000;

app.use(express.json())
app.use(cors())
// app.get('/v1/user', (req, res) => {
//     let user={
//         userName:'Ali',
//         userAge:30,
//         user_id:2,
//         varified:'true'
//     }
//   res.status(505).json(user)
// })
const users = []
app.post("/v1/signup", (req, res) => {
  const { email, password } = req.body;
  // console.log('emailcxc', email,password);
  
  res.status(200).json({
    message: "user added",
    status: "true",
    token: "dsdsd7sa7dsadsa",
    user:{email,password}
  });
const user = {
  email,
  password
}
users.push(user)
console.log('user Data', users);

});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
