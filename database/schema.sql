CREATE TABLE users (

   id SERIAL PRIMARY KEY,

   name VARCHAR(100),

   email VARCHAR(100) UNIQUE,

   password TEXT,

   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);



CREATE TABLE tasks (

   id SERIAL PRIMARY KEY,

   title VARCHAR(255) NOT NULL,

   description TEXT,

   status VARCHAR(20) DEFAULT 'pending',

   priority VARCHAR(20) DEFAULT 'medium',

   due_date DATE,

   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

   user_id INT REFERENCES users(id)

);