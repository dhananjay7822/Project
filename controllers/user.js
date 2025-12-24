const User = require("../model/user");

module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};

module.exports.signup = async (req, res , next) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({ email, username });
    const registaredUser = await User.register(newUser, password);
    console.log(registaredUser);
    req.login(registaredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Wekcome to Wanterlust");
      return res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    return res.redirect("/signup");
  }
};

module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.login = async (req, res) => {
  req.flash("success", "Welcome back to Wanderlust!");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};


module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "you are successfully logout");
   return res.redirect("/listings");
  });
};
