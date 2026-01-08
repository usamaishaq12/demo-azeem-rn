let logCounter = 0;

const customLog = (message: string, payload: any = null) => {
   logCounter += 1;
   const timestamp = new Date().toLocaleString();
   const logNumber = logCounter.toString().padStart(3, '0');

   console.log(`\n--- Log #${logNumber} ---`);
   console.log(`Time: ${timestamp}`);
   console.log(`Message: ${message}`);

   if (payload) {
      console.log('Payload:', JSON.stringify(payload, null, 2));
   }

   console.log('---------------------\n');
};

export default customLog;

// example usage

// import customLog from './customlog';

// Example usage
// customLog('Fetching user data', { userId: 12345 });
// customLog('Error in API call', { error: 'Network Error' });
// customLog('User logged in');

// example output

// --- Log #001 ---
// Time: 8/19/2024, 10:15:30 AM
// Message: Fetching user data
// Payload: {
//   "userId": 12345
// }
// ---------------------

// --- Log #002 ---
// Time: 8/19/2024, 10:16:01 AM
// Message: Error in API call
// Payload: {
//   "error": "Network Error"
// }
// ---------------------

// --- Log #003 ---
// Time: 8/19/2024, 10:16:45 AM
// Message: User logged in
// ---------------------

//created by hafiz waqas ali on 10 july 2024
