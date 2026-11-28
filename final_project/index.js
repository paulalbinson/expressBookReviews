const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();

// CRITICAL: Tells Express to trust Nginx's proxy headers - Remove this if you aren't using a nginx proxy setup.
app.set('trust proxy', true);

app.set('json spaces', 4); // Output JSON with readable indentation

app.use(express.json());

app.use("/customer", session({secret: "fingerprint_customer", resave: true, saveUninitialized: true}))

app.use("/customer/auth/*", function auth(req, res, next) {
    // Check if user is logged in and has valid access token
    if (req.session.authorization) {
        let token = req.session.authorization['accessToken'];

        // Verify JWT token
        jwt.verify(token, "access", {algorithms: ['HS256']}, (err, user) => {
            if (!err) {
                req.user = user;
                next(); // Proceed to the next middleware
            } else {
                return res.status(401).json({message: "User not authenticated"});
            }
        });
    } else {
        return res.status(401).json({message: "User not logged in"});
    }
});

const PORT = 3001;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

// This is used for if a URL is invalid (unknown endpoint). IMPORTANT: Keep after all recognised routes
app.use((req, res) => {
    res.status(404).json({ message: 'Unknown endpoint' });
});

app.listen(PORT, () => {
    console.log("Server is running");

    // Tell PM2 this specific worker is fully booted and safe to handle traffic - Remove this if the app isn't managed by PM2
    if (process.send) {
        process.send('ready');
    }
});
