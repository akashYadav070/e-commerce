import { connect } from 'mongoose';

const connectDB = async () => {
  try {
    await connect('mongodb://127.0.0.1:27017/productcrud');
    console.log('MongoDB Connected');
  } catch (error) {
    console.log('Database Connection Error:', error.message);
    process.exit(1);
  }
};

export default connectDB;