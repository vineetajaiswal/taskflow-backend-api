const pool = require("../config/db");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");



const registerUser = async (req, res) => {

   try {

      const { name, email, password } = req.body;

      // check existing user
      const userExists = await pool.query(

         `SELECT * FROM users WHERE email = $1`,

         [email]

      );

      if(userExists.rows.length > 0) {

         return res.status(400).json({

            message: "User already exists"

         });

      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // insert user
      const newUser = await pool.query(

         `INSERT INTO users(name, email, password)
          VALUES($1, $2, $3)
          RETURNING id, name, email`,

         [name, email, hashedPassword]

      );

      res.status(201).json({

         message: "User Registered",

         user: newUser.rows[0]

      });

   } catch(error) {

      res.status(500).json({

         message: error.message

      });

   }

};

const loginUser = async (req, res) => {

   try {

      const { email, password } = req.body;

      // check user exists
      const user = await pool.query(

         `SELECT * FROM users WHERE email = $1`,

         [email]

      );

      if(user.rows.length === 0) {

         return res.status(400).json({

            message: "User Not Found"

         });

      }

      const existingUser = user.rows[0];

      // compare password
      const isMatch = await bcrypt.compare(

         password,

         existingUser.password

      );

      if(!isMatch) {

         return res.status(400).json({

            message: "Invalid Password"

         });

      }

      // generate JWT
      const token = jwt.sign(

         {

            id: existingUser.id

         },

         process.env.JWT_SECRET,

         {

            expiresIn: "1d"

         }

      );
 
      res.json({

         message: "Login Successful",

         token

      });

   } catch(error) {

      res.status(500).json({

         message: error.message

      });

   }

};

module.exports = {

   registerUser,
   loginUser

};