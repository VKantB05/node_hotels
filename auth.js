const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const Person = require('./models/person');
const Menu = require('./models/menu');

passport.use(new LocalStrategy(async(username, password,done) =>{
  try{
   // console.log('received credentials :', username, password);
    const user = await Person.findOne({ username: username });
    if (!user) {
      return done(null, false, { message: 'Incorrect username.' });
    }
    // Here you would typically check the password
    const isPasswordMatch =  await user.comparePassword(password);
    if (!isPasswordMatch) {
      return done(null, false, { message: 'Incorrect password.' });
    }
    return done(null, user);
  }catch(err){
    return done(err);
  }
}))

module.exports = passport;