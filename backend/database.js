// database.js
require('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');

// 1. Connect to Cloud PostgreSQL (Supabase / Neon / Vercel Postgres)
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: { require: true, rejectUnauthorized: false } // Required for cloud DBs
  },
  logging: false 
});

// 2. Define User
const User = sequelize.define('User', {
  full_name: { type: DataTypes.STRING, allowNull: false },
  aadhar_no: { type: DataTypes.STRING, unique: true, allowNull: false },
  mobile_no: { type: DataTypes.STRING, allowNull: false },
  hashed_password: { type: DataTypes.STRING, allowNull: false },
  is_admin: { type: DataTypes.BOOLEAN, defaultValue: false }
});

// 3. Define Property
const Property = sequelize.define('Property', {
  property_number: { type: DataTypes.STRING, unique: true, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'PENDING' },
  tx_hash: { type: DataTypes.STRING, allowNull: true },
  is_for_sale: { type: DataTypes.BOOLEAN, defaultValue: false },
  price: { type: DataTypes.STRING, allowNull: true }
});

// 4. 🟢 NEW: Serverless-safe OTP Storage 🟢
const OtpRecord = sequelize.define('OtpRecord', {
  mobile_no: { type: DataTypes.STRING, unique: true, allowNull: false },
  otp: { type: DataTypes.STRING, allowNull: false },
  expires_at: { type: DataTypes.DATE, allowNull: false }
});

// Relationships
User.hasMany(Property, { foreignKey: 'owner_id' });
Property.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

// Sync tables
sequelize.sync();

module.exports = { sequelize, User, Property, OtpRecord };