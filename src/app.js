import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from '../openapi.json' with { type: 'json' };

const app = express()

app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

import taskRouter from './routes/task.routes.js'

app.use('/', taskRouter);

export { app };