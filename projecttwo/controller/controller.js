let USER = require('../model/model')

exports.loginPage = async (req, res) => {
    res.render("login.ejs", {
        error: "",
        data: {}
    });
};


exports.signUp = async (req, res) => {
    res.render("signup.ejs", {
        data: {},
        error: ""
    });
};


exports.signupUser = async (req, res) => {
    const data = req.body;

    const username = data.username;
    const email = data.email;
    const password = data.password;

    // 1. Required fields
    if (!username || !email || !password) {
        return res.render("signup.ejs", {
            error: "All fields are required",
            data: data
        });
    }

    // 2. Check username
    const user = await USER.findOne({ username: username });

    // 3. Check email
    const emailExist = await USER.findOne({ email: email });

    // 4. If duplicate username + email
    if (user && emailExist) {
        return res.render("signup.ejs", {
            error: "User already exists",
            data: data
        });
    }

    // 5. If only username exists
    if (user) {
        return res.render("signup.ejs", {
            error: "Username already taken",
            data: data
        });
    }

    // 6. If only email exists
    if (emailExist) {
        return res.render("signup.ejs", {
            error: "Email already registered",
            data: data
        });
    }

    // 7. Create user
    await USER.create(data);

    res.redirect("/");
};


exports.loginUser = async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = await USER.findOne({ username: username });

    if (!user) {
        return res.render("login.ejs", {
            error: "User not found",
            data: { username }
        });
    }

    if (user.password !== password) {
        return res.render("login.ejs", {
            error: "Incorrect password",
            data: { username }
        });
    }

    // SUCCESS → Redirect to dashboard
    res.redirect("/dashboard?username=" + username);
};



exports.logout = async (req, res) => {
    res.redirect('/')
}