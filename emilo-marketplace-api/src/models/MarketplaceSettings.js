import mongoose from 'mongoose';

const marketplaceSettingsSchema = new mongoose.Schema({
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  marketplace: {
    name: { type: String, default: '' },
    logo: { type: String, default: '' },
  },
  domain: {
    customDomain: { type: String, default: '' },
    status: { type: String, default: 'unverified' },
  },
  email: {
    provider: { type: String, default: 'emilo' },
    address: { type: String, default: '' },
    replyTo: { type: String, default: '' },
    senderName: { type: String, default: '' },
  },
  localization: {
    currency: { type: String, default: 'USD' },
    language: { type: String, default: 'en' },
    timezone: { type: String, default: 'UTC' },
  },
  control: {
    privateMarketplace: { type: Boolean, default: false },
    disableFiles: { type: Boolean, default: false },
    approveUsers: { type: Boolean, default: false },
    restrictViewing: { type: Boolean, default: false },
    restrictPosting: { type: Boolean, default: false },
    restrictTransaction: { type: Boolean, default: false },
    approveListings: { type: Boolean, default: false },
  }
}, {
  timestamps: true
});

export default mongoose.model('MarketplaceSettings', marketplaceSettingsSchema);
