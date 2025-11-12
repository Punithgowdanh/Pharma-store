import app from './app.js';
import { assertDatabaseConnection } from './config/database.js';

const PORT = process.env.PORT || 4000;

await assertDatabaseConnection();

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});


