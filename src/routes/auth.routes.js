const router = require("express").Router();
const { login, register, logout } = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const admincontroller = require("../controllers/auth.controller")


/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: Admin Authentication APIs
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new admin
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@example.com
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       201:
 *         description: Admin registered successfully
 *         content:
 *           application/json:
 *             example:
 *               message: Admin registered successfully
 *       400:
 *         description: Admin already exists or validation error
 *         content:
 *           application/json:
 *             example:
 *               message: Registration failed
 *               error: Admin already exists
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login admin and get JWT token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@example.com
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             example:
 *               token: eyJh...your.jwt.token...
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             example:
 *               message: Invalid credentials
 */

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout admin and blacklist JWT token
 *     tags: [Authentication]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 *         content:
 *           application/json:
 *             example:
 *               message: Logged out successfully
 *       401:
 *         description: Unauthorized, missing/invalid token
 *         content:
 *           application/json:
 *             example:
 *               message: Invalid token
 */





router.post("/register", register);
router.post("/login", login);
router.post("/logout", authMiddleware, logout); // protected route
router.post("/add",admincontroller.register)

module.exports = router;
