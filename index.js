const axios = require('axios');
const cron = require('node-cron');

const URL = 'https://apppx-bayw.onrender.com/ping-db';

async function ping() {
  try {
    await axios.get(URL, { timeout: 10000 });
    console.log(`[OK] ${new Date().toISOString()}`);
  } catch (err) {
    console.error(`[FAIL] ${new Date().toISOString()} - ${err.message}`);
  }
}

// cada 5 minutos
cron.schedule('*/1 * * * *', ping);

console.log('Ping activo');
