import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const MONGODB_URI = 'mongodb+srv://nehabhardwazgtl_db_user:qDxEAEU7zkJhUqB9@cluster0.gyvzhxx.mongodb.net/admin_dashboard';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: 'admin',
  },
  lastLogin: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function createAdmin() {
  await mongoose.connect(MONGODB_URI);

  const existingAdmin = await User.findOne({ email: 'admin@printsquare.com' });
  if (existingAdmin) {
    console.log('Admin user already exists');
    return;
  }

  const hashedPassword = await bcrypt.hash('admin123', 12);

  const adminUser = new User({
    name: 'Admin User',
    email: 'admin@printsquare.com',
    password: hashedPassword,
    role: 'admin',
  });

  await adminUser.save();
  console.log('Admin user created successfully');
  process.exit(0);
}

createAdmin().catch(console.error);