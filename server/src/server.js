import './config/env.js';
import app from './app.js';
import { config } from './config/env.js';

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port} (${config.nodeEnv})`);
  console.log(`Backend API: http://localhost:${config.port}/api/health`);
});
