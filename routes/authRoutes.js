const express = require("express");

const router = express.Router();

const {

   registerUser,
   loginUser

} = require("../controllers/authController");

const {

   registerValidation,

   loginValidation

} = require("../validators/authValidator");

const validationMiddleware = require("../middleware/validationMiddleware");


/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register User
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User Registered Successfully
 */
router.post(

   "/register",

   registerValidation,

   validationMiddleware,

   registerUser

);


/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login User
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login Successful
 */
router.post(

   "/login",

   loginValidation,

   validationMiddleware,

   loginUser

);

module.exports = router;