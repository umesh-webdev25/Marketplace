import MarketplaceSettings from '../models/MarketplaceSettings.js';

export const getSettings = async (req, res) => {
  try {
    const vendorId = req.user._id;
    let settings = await MarketplaceSettings.findOne({ vendorId });
    
    if (!settings) {
      settings = await MarketplaceSettings.create({ vendorId });
    }
    
    res.status(200).json({
      status: 'success',
      data: { settings }
    });
  } catch (err) {
    res.status(400).json({
      status: 'fail',
      message: err.message
    });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const vendorId = req.user._id;
    const updateData = req.body;
    
    const settings = await MarketplaceSettings.findOneAndUpdate(
      { vendorId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
    
    res.status(200).json({
      status: 'success',
      data: { settings }
    });
  } catch (err) {
    res.status(400).json({
      status: 'fail',
      message: err.message
    });
  }
};
