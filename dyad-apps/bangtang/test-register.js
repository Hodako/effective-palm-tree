const axios = require('axios');

const EXPRESS_API_URL = process.env.EXPRESS_API_URL || 'http://localhost:3001';

async function testRegister() {
  console.log('🧪 Testing Registration Functionality...\n');
  console.log(`Connecting to: ${EXPRESS_API_URL}\n`);
  
  // Test case 1: Health check first
  console.log('1. Testing health check endpoint:');
  try {
    const response = await axios.get(`${EXPRESS_API_URL}/api/health`, {
      timeout: 5000
    });
    console.log('✅ SUCCESS: Health check passed');
    console.log('Response:', response.data);
  } catch (error) {
    console.log('❌ FAILED: Health check');
    if (error.code === 'ECONNREFUSED') {
      console.log('Error: Connection refused. Is the Express server running?');
      console.log('Start it with: npm run dev:server');
    } else if (error.code === 'ENOTFOUND') {
      console.log('Error: Host not found. Check EXPRESS_API_URL in your .env file');
    } else if (error.response) {
      console.log('Error response:', {
        status: error.response.status,
        data: error.response.data
      });
    } else {
      console.log('Error:', error.message);
    }
    // Don't continue with other tests if health check fails
    return;
  }
  
  console.log('\n' + '─'.repeat(50) + '\n');
  
  // Test case 2: Valid registration
  console.log('2. Testing valid registration:');
  try {
    const timestamp = Date.now();
    const testEmail = `testuser${timestamp}@example.com`;
    
    const response = await axios.post(`${EXPRESS_API_URL}/api/auth/register`, {
      name: 'Test User',
      email: testEmail,
      password: 'password123'
    }, {
      timeout: 5000
    });
    
    console.log('✅ SUCCESS: Valid registration test passed');
    console.log('Response:', {
      status: response.status,
      data: response.data
    });
  } catch (error) {
    console.log('❌ FAILED: Valid registration test');
    if (error.code === 'ECONNREFUSED') {
      console.log('Error: Connection refused. Is the Express server running?');
    } else if (error.response) {
      console.log('Error response:', {
        status: error.response.status,
        data: error.response.data
      });
    } else {
      console.log('Error:', error.message);
    }
  }
  
  console.log('\n' + '─'.repeat(50) + '\n');
  
  // Test case 3: Duplicate email
  console.log('3. Testing duplicate email registration:');
  try {
    const response = await axios.post(`${EXPRESS_API_URL}/api/auth/register`, {
      name: 'Another User',
      email: 'admin@example.com', // Already exists from seed
      password: 'password123'
    }, {
      timeout: 5000
    });
    
    console.log('❌ FAILED: Should have rejected duplicate email');
    console.log('Response:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('✅ SUCCESS: Duplicate email correctly rejected');
      console.log('Error response:', {
        status: error.response.status,
        data: error.response.data
      });
    } else {
      console.log('Error:', error.message);
    }
  }
  
  console.log('\n' + '─'.repeat(50) + '\n');
  
  // Test case 4: Missing name
  console.log('4. Testing missing name:');
  try {
    const response = await axios.post(`${EXPRESS_API_URL}/api/auth/register`, {
      email: 'test@example.com',
      password: 'password123'
    }, {
      timeout: 5000
    });
    
    console.log('❌ FAILED: Should have rejected missing name');
    console.log('Response:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('✅ SUCCESS: Missing name correctly rejected');
      console.log('Error response:', {
        status: error.response.status,
        data: error.response.data
      });
    } else {
      console.log('Error:', error.message);
    }
  }
  
  console.log('\n' + '─'.repeat(50) + '\n');
  
  // Test case 5: Invalid email format
  console.log('5. Testing invalid email format:');
  try {
    const response = await axios.post(`${EXPRESS_API_URL}/api/auth/register`, {
      name: 'Test User',
      email: 'invalid-email',
      password: 'password123'
    }, {
      timeout: 5000
    });
    
    console.log('❌ FAILED: Should have rejected invalid email format');
    console.log('Response:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('✅ SUCCESS: Invalid email format correctly rejected');
      console.log('Error response:', {
        status: error.response.status,
        data: error.response.data
      });
    } else {
      console.log('Error:', error.message);
    }
  }
  
  console.log('\n' + '─'.repeat(50) + '\n');
  
  // Test case 6: Short password
  console.log('6. Testing short password:');
  try {
    const response = await axios.post(`${EXPRESS_API_URL}/api/auth/register`, {
      name: 'Test User',
      email: 'test@example.com',
      password: 'short'
    }, {
      timeout: 5000
    });
    
    console.log('❌ FAILED: Should have rejected short password');
    console.log('Response:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('✅ SUCCESS: Short password correctly rejected');
      console.log('Error response:', {
        status: error.response.status,
        data: error.response.data
      });
    } else {
      console.log('Error:', error.message);
    }
  }
}

// Run the test
testRegister().catch(console.error);