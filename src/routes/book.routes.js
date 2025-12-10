const router = require("express").Router();
const authMiddleware = require("../middleware/auth.middleware");
const { createBook, getBooks } = require("../controllers/book.controller");


/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Book Management APIs
 */

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Create a new book
 *     tags: [Books]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *               - quantity
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Node.js Design Patterns"
 *               author:
 *                 type: string
 *                 example: "Mario Casciaro"
 *               category:
 *                 type: string
 *                 example: "Programming"
 *               quantity:
 *                 type: number
 *                 example: 5
 *     responses:
 *       201:
 *         description: Book created successfully
 *         content:
 *           application/json:
 *             example:
 *               _id: 65a27b1d1234567890abcd12
 *               title: "Node.js Design Patterns"
 *               author: "Mario Casciaro"
 *               category: "Programming"
 *               quantity: 5
 *               __v: 0
 *       400:
 *         description: Failed to create book
 *         content:
 *           application/json:
 *             example:
 *               message: Failed to create book
 *               error: Validation error details
 */

/**
 * @swagger
 * /books:
 *   get:
 *     summary: Get all books
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: List of all books
 *         content:
 *           application/json:
 *             example:
 *               - _id: 65a27b1d1234567890abcd12
 *                 title: "Node.js Design Patterns"
 *                 author: "Mario Casciaro"
 *                 category: "Programming"
 *                 quantity: 5
 *                 __v: 0
 *               - _id: 65a27b1d234567890abcd13
 *                 title: "Clean Code"
 *                 author: "Robert C. Martin"
 *                 category: "Programming"
 *                 quantity: 3
 *                 __v: 0
 *       500:
 *         description: Failed to fetch books
 *         content:
 *           application/json:
 *             example:
 *               message: Failed to fetch books
 *               error: Internal error message
 */


router.post("/", authMiddleware, createBook);
router.get("/", getBooks);

module.exports = router;
