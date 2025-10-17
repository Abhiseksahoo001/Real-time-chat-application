import jwt from 'jsonwebtoken';
const createTokenAndSaveCookies =  (usedId, res) => {
    const token = jwt.sign({ usedId }, process.env.JWT_SECRET, {
        expiresIn: '10d',
         // Token expires in 1 day
    });
    res.cookie('token', token, {
        httpOnly: true,
        secure: true, // Set to true in production  
        sameSite: 'strict',
        maxAge: 10 * 24 * 60 * 60 * 1000,   
});
}
export default createTokenAndSaveCookies;