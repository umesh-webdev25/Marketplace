import User from '../models/User.js';
import MarketplaceSettings from '../models/MarketplaceSettings.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '90d',
  });
};

export const registerUser = async (userData) => {
  const { name, email, company, password } = userData;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error('Email already in use');
  }

  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = await User.create({
    name,
    email,
    company,
    password: hashedPassword,
  });

  // Create default marketplace settings for the new vendor
  await MarketplaceSettings.create({
    vendorId: newUser._id,
    marketplace: {
      name: company || '',
      logo: ''
    }
  });

  newUser.password = undefined;
  const token = signToken(newUser._id);
  
  return { user: newUser, token };
};

export const loginUser = async (credentials) => {
  const { email, password } = credentials;

  if (!email || !password) {
    throw new Error('Please provide email and password');
  }

  const user = await User.findOne({ email }).select('+password');
  
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new Error('Incorrect email or password');
  }

  const token = signToken(user._id);
  user.password = undefined;

  return { user, token };
};
