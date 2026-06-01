const express = require("express");

const router = express.Router();

const {

   createTask,

   getTasks,

   updateTask,

   deleteTask

} = require("../controllers/taskController");

const authMiddleware = require("../middleware/authMiddleware");

/**
 * @swagger
 * /api/tasks/create-task:
 *   post:
 *     summary: Create Task
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *               priority:
 *                 type: string
 *               due_date:
 *                 type: string
 *     responses:
 *       201:
 *         description: Task Created Successfully
 */
router.post(

   "/create-task",

   authMiddleware,

   createTask

);


/**
 * @swagger
 * /api/tasks/my-tasks:
 *   get:
 *     summary: Get My Tasks
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of User Tasks
 */
router.get(

   "/my-tasks",

   authMiddleware,

   getTasks

);

router.put(

   "/update-task/:id",

   authMiddleware,

   updateTask

);

router.delete(

   "/delete-task/:id",

   authMiddleware,

   deleteTask

);

module.exports = router;