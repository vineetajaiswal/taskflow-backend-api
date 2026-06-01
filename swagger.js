const swaggerJsdoc = require("swagger-jsdoc");

const options = {

   definition: {

      openapi: "3.0.0",

      info: {

         title: "TaskFlow API",

         version: "1.0.0",

         description: "Todo Backend API with JWT Authentication"

      },

      servers: [

         {

            url: "http://localhost:3000"

         }

      ],

      components: {

         securitySchemes: {

            BearerAuth: {

               type: "http",

               scheme: "bearer",

               bearerFormat: "JWT"

            }

         }

      },

      security: [

         {

            BearerAuth: []

         }

      ]

   },

   apis: ["./routes/*.js"]

};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;