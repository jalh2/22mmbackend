const mongoose = require('mongoose');
const { getBucket } = require('../utils/gridfs');

const getImage = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ message: 'Invalid image ID' });
    }

    console.log(`[ImageController] Requesting image ${id}`);
    const bucket = getBucket();
    const _id = new mongoose.Types.ObjectId(id);
    
    const files = await bucket.find({ _id }).toArray();
    
    if (!files || files.length === 0) {
      console.log(`[ImageController] Image ${id} not found in GridFS`);
      return res.status(404).json({ message: 'Image not found' });
    }
    
    const file = files[0];
    // Check metadata.contentType first, then root contentType
    const contentType = (file.metadata && file.metadata.contentType) || file.contentType || 'application/octet-stream';
    
    console.log(`[ImageController] Found image ${id}: type=${contentType}, length=${file.length}`);
    
    res.set('Content-Type', contentType);
    // res.set('Content-Length', file.length); // Let Express set this from buffer length

    const downloadStream = bucket.openDownloadStream(_id);
    
    const chunks = [];
    downloadStream.on('data', (chunk) => chunks.push(chunk));
    downloadStream.on('error', (err) => {
        console.error('[ImageController] Download stream error:', err);
        next(err);
    });
    downloadStream.on('end', () => {
        const buffer = Buffer.concat(chunks);
        console.log(`[ImageController] Sending buffer of size: ${buffer.length}`);
        res.send(buffer);
    });
    
  } catch (error) {
    next(error);
  }
};

module.exports = { getImage };
