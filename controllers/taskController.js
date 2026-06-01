const pool = require("../config/db");



const createTask = async (req, res) => {

    try {

        const {

            title,
            description,
            status,
            priority,
            due_date

        } = req.body;

        const newTask = await pool.query(

            `INSERT INTO tasks
         (
            title,
            description,
            status,
            priority,
            due_date,
            user_id
         )

         VALUES($1, $2, $3, $4, $5, $6)

         RETURNING *`,

            [

                title,
                description,
                status,
                priority,
                due_date,
                req.user.id

            ]

        );

        res.status(201).json({

            message: "Task Created",

            task: newTask.rows[0]

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

const getTasks = async (req, res) => {

    try {

        const { status, priority } = req.query;

        let query =

            `SELECT * FROM tasks
       WHERE user_id = $1`;

        let values = [req.user.id];

        // filter by status
        if (status) {

            query += ' AND status = $2';

            values.push(status);

        }

        // filter by priority
        if (priority) {

            query += ` AND priority = $${values.length + 1}`;

            values.push(priority);

        }

        query += ` ORDER BY created_at DESC`;

        const tasks = await pool.query(

            query,

            values

        );

        res.json(tasks.rows);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

const updateTask = async (req, res) => {

    try {

        const {

            title,
            description,
            status,
            priority,
            due_date

        } = req.body;

        const updatedTask = await pool.query(

            `UPDATE tasks
          SET title = $1,
              description = $2,
              status = $3,
              priority = $4,
              due_date = $5
          WHERE id = $6
          AND user_id = $7
          RETURNING *`,

            [

                title,
                description,
                status,
                priority,
                due_date,
                req.params.id,
                req.user.id

            ]

        );

        // task not found
        if (updatedTask.rows.length === 0) {

            return res.status(404).json({

                message: "Task Not Found"

            });

        }

        res.json({

            message: "Task Updated Successfully",

            task: updatedTask.rows[0]

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


const deleteTask = async (req, res) => {

    try {

        const deletedTask = await pool.query(

            `DELETE FROM tasks
          WHERE id = $1
          AND user_id = $2
          RETURNING *`,

            [

                req.params.id,

                req.user.id

            ]

        );

        // task not found
        if (deletedTask.rows.length === 0) {

            return res.status(404).json({

                message: "Task Not Found"

            });

        }

        res.json({

            message: "Task Deleted Successfully"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

module.exports = { createTask, getTasks, updateTask, deleteTask };