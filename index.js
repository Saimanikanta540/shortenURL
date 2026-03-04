const express = require('express')
const path = require('path')
const {connectMongoDB} = require('./connect')
const staticRoute = require('./routes/staticRoute')
const urlRoute = require('./routes/url')
const userRoute = require('./routes/user')
const {getRedirectURL} = require('./controllers/url')
const app = express()
const port = 3000

connectMongoDB('mongodb://localhost:27017/short-url')
.then(()=>console.log(`Connected to MongoDB!`))

app.set('view engine','ejs');
app.set('views',path.resolve('./views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static routes must come before the catch-all /:shortId route
app.use('/',staticRoute);

// API routes
app.use('/url',urlRoute);
app.use('/user',userRoute);

// Short URL redirect - catch-all route (must be last)
app.get('/:shortId', getRedirectURL);

app.listen(port,()=>console.log(`Server is running at ${port}`));