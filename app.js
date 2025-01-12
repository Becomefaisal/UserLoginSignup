const express = require("express");
const path = require('path');
const app = express();
const methodOverride = require('method-override');
const mongoose = require('mongoose');
app.use(methodOverride('_method'));

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb+srv://becomefaisal:KOXu5TSvL9wJsVBe@cluster0.hnxlz.mongodb.net/test');
}

const userSchema = new mongoose.Schema({ Email: String, Password: String });
const User = mongoose.model('User', userSchema);

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

app.get('/login', (req, res) => {
  res.render("./index");
});

app.get('/SignUp', (req, res) => {
  res.render("./Signup");
});

app.post('/SignUp', (req, res) => {
  const user = new User({ Email: req.body.username, Password: req.body.password });
  user.save().then(() => {
    console.log('User created');
  });
  res.redirect('/login');
});