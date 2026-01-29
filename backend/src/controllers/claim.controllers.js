const Claim = require('../models/Claim');
const Deal = require('../models/Deal');

exports.createClaim = async (req, res) => {
  const { dealId } = req.body;

  try {
    const deal = await Deal.findById(dealId);
    
    // Check if user is eligible for locked deals
    if (deal.isLocked && !req.user.isVerified) {
      return res.status(403).json({ message: 'Account verification required for this deal' });
    }

    // Save data to MongoDB
    const claim = await Claim.create({
      user: req.user._id, // Attached by auth middleware
      deal: dealId,
      status: 'pending'
    });

    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: 'Claim failed' });
  }
};