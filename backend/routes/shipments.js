const express = require('express');
const Shipment = require('../models/Shipment');
const { verifyToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// GET /api/shipments — List all shipments (with optional status filter)
router.get('/', verifyToken, async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { trackingNumber: { $regex: search, $options: 'i' } },
        { origin: { $regex: search, $options: 'i' } },
        { destination: { $regex: search, $options: 'i' } },
        { carrier: { $regex: search, $options: 'i' } },
      ];
    }

    const shipments = await Shipment.find(filter)
      .populate('createdBy', 'username')
      .sort({ createdAt: -1 });

    res.json(shipments);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/shipments/:id — Get a single shipment
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.id).populate('createdBy', 'username');
    if (!shipment) {
      return res.status(404).json({ message: 'Shipment not found' });
    }
    res.json(shipment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/shipments — Create a new shipment (Admin only)
router.post('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const shipment = new Shipment({
      ...req.body,
      createdBy: req.user.id,
    });
    await shipment.save();
    res.status(201).json(shipment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT /api/shipments/:id — Update a shipment (Admin only)
router.put('/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const shipment = await Shipment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!shipment) {
      return res.status(404).json({ message: 'Shipment not found' });
    }
    res.json(shipment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/shipments/:id — Delete a shipment (Admin only)
router.delete('/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const shipment = await Shipment.findByIdAndDelete(req.params.id);
    if (!shipment) {
      return res.status(404).json({ message: 'Shipment not found' });
    }
    res.json({ message: 'Shipment deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
