import connectToDatabase from "./mongoose.js";

let isInitialized = false;

export async function initializeDatabase() {
  if (isInitialized) {
    return;
  }

  try {
    console.log('🚀 Initializing MongoDB connection...');
    await connectToDatabase();
    isInitialized = true;
    console.log('✅ Database initialization completed');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    // Don't throw here to prevent app crash, let individual requests handle retries
  }
}

// Auto-initialize in production
if (process.env.NODE_ENV === 'production') {
  initializeDatabase();
}