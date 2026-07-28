import express from 'express';

const app = express()
const port = 3000

app.get('/', (req, res) => {
  return res.status(200).send({
    "name": "Task API", "version": "1.0", "endpoints": ["/tasks"]
  })
})

app.get('/health', (req, res) => {
  return res.status(200).send({
    "status": "ok"
  })
})
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});