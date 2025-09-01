
import * as swaggerJsdoc from "swagger-jsdoc";
import * as path from "path";

// When running from the compiled 'dist' folder, the path needs to go up one level
const apiFilePath = path.resolve(__dirname, "../index.ts");

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Express API with Swagger",
      version: "1.0.0",
      description:
        "This is a simple CRUD API application made with Express and documented with Swagger",
    },
    servers: [
      {
        url: "http://localhost:8080",
      },
    ],
  },
  // Use the resolved path
  apis: [apiFilePath],
};

export const specs = swaggerJsdoc(options);
