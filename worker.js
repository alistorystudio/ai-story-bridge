const fs = require('fs');
const { execFileSync } = require('child_process');

let lastTask = '';

function checkTasks() {
  try {
    execFileSync('git', ['pull', '--ff-only'], { stdio: 'ignore' });

    const file = 'jobs/task.json';

    if (!fs.existsSync(file)) {
      console.log('Waiting for Claude tasks...');
      return;
    }

    const task = JSON.parse(fs.readFileSync(file, 'utf8'));

    if (task.id !== lastTask) {
      lastTask = task.id;
      console.log('NEW TASK RECEIVED:', JSON.stringify(task));
      console.log('Task detected. Rendering is not enabled yet.');
    }
  } catch (error) {
    console.log('Check failed:', error.message);
  }
}

console.log('AI STORY STUDIO WORKER STARTED');
checkTasks();
setInterval(checkTasks, 30000);
