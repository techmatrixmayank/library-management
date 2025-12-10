const router = require("express").Router();
const authMiddleware = require("../middleware/auth.middleware");
const { issueBook } = require("../controllers/issue.controller");

/**
 * @swagger
 * tags:
 *   name: Issue
 *   description: Book Issuing APIs
 */

/**
 * @swagger
 * /issues:
 *   post:
 *     summary: Issue a book to a user
 *     tags: [Issue]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userName
 *               - bookId
 *             properties:
 *               userName:
 *                 type: string
 *                 example: "John Doe"
 *               bookId:
 *                 type: string
 *                 example: "65a27d8f1234567890abce42"
 *     responses:
 *       201:
 *         description: Book issued successfully
 *         content:
 *           application/json:
 *             example:
 *               _id: 65a27da71234567890abce55
 *               userName: "John Doe"
 *               bookId: "65a27d8f1234567890abce42"
 *               issuedAt: "2025-12-10T10:30:00.000Z"
 *               __v: 0
 *       400:
 *         description: Failed to issue book
 *         content:
 *           application/json:
 *             example:
 *               message: "Failed to issue book"
 *               error: "Book quantity exceeded"
 */



router.post("/", authMiddleware, issueBook);

module.exports = router;
