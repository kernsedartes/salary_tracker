import { Pool } from 'pg'
import 'dotenv/config'

// Pool — пул соединений с базой. Вместо того чтобы открывать новое соединение
// на каждый запрос, pg держит несколько готовых соединений и переиспользует их.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export default pool
