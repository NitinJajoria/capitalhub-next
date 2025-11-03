import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
	throw new Error(
		"Please add your MongoDB URI to the environment (MONGODB_URI)"
	);
}

let cached = global.mongoose;

if (!cached) {
	cached = global.mongoose = { conn: null, promise: null };
}

// Connection options with better timeout and retry settings
const connectionOptions = {
	bufferCommands: false,
	serverSelectionTimeoutMS: 30000, // 30 seconds
	socketTimeoutMS: 45000, // 45 seconds
	connectTimeoutMS: 30000, // 30 seconds
	maxPoolSize: 10,
	minPoolSize: 5,
	maxIdleTimeMS: 30000,
	retryWrites: true,
	retryReads: true,
};

// Retry configuration
const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds

// Helper function to wait
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export default async function connectToDatabase(retryCount = 0) {
	if (cached.conn && mongoose.connection.readyState === 1) {
		return cached.conn;
	}

	if (!cached.promise) {
		mongoose.set("strictQuery", true);
		
		// Add connection event listeners for better debugging
		mongoose.connection.on('connected', () => {
			console.log('✅ MongoDB connected successfully');
		});

		mongoose.connection.on('error', (err) => {
			console.error('❌ MongoDB connection error:', err);
		});

		mongoose.connection.on('disconnected', () => {
			console.log('⚠️ MongoDB disconnected');
		});

		cached.promise = mongoose
			.connect(MONGODB_URI, connectionOptions)
			.then((mongoose) => {
				console.log('🚀 MongoDB connection established');
				return mongoose;
			})
			.catch(async (error) => {
				console.error('💥 MongoDB connection failed:', error);
				cached.promise = null; // Reset promise on failure
				
				// Retry logic
				if (retryCount < MAX_RETRIES) {
					console.log(`🔄 Retrying MongoDB connection... (${retryCount + 1}/${MAX_RETRIES})`);
					await wait(RETRY_DELAY * (retryCount + 1)); // Exponential backoff
					return connectToDatabase(retryCount + 1);
				}
				
				throw new Error(`MongoDB connection failed after ${MAX_RETRIES} retries: ${error.message}`);
			});
	}

	try {
		cached.conn = await cached.promise;
		return cached.conn;
	} catch (error) {
		cached.promise = null; // Reset promise on failure
		
		// Retry logic for cached promise failures
		if (retryCount < MAX_RETRIES) {
			console.log(`🔄 Retrying MongoDB connection... (${retryCount + 1}/${MAX_RETRIES})`);
			await wait(RETRY_DELAY * (retryCount + 1)); // Exponential backoff
			return connectToDatabase(retryCount + 1);
		}
		
		throw new Error(`MongoDB connection failed after ${MAX_RETRIES} retries: ${error.message}`);
	}
}
