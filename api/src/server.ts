import { app } from './app'
const port = Number(process.env.PORT ?? 4000)
app.listen(port, () => console.log(`CartKit API listening on port ${port}`))
