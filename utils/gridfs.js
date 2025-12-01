const mongoose = require('mongoose');
const { Readable } = require('stream');

let bucket;

const getBucket = () => {
  if (!bucket) {
    bucket = new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
      bucketName: 'images'
    });
  }
  return bucket;
};

const uploadToGridFS = (buffer, filename, mimetype) => {
  console.log(`[GridFS] Uploading ${filename} (${mimetype}), size: ${buffer.length} bytes`);
  return new Promise((resolve, reject) => {
    const bucket = getBucket();
    const uploadStream = bucket.openUploadStream(filename, {
      contentType: mimetype, // Try top-level for backward compatibility
      metadata: { contentType: mimetype } // Store in metadata as per new spec
    });

    const readStream = Readable.from(buffer);
    console.log(`[GridFS] Starting stream pipe for ${filename}`);

    readStream.pipe(uploadStream)
      .on('error', (error) => {
        console.error('[GridFS] Upload stream error:', error);
        reject(error);
      })
      .on('finish', () => {
        console.log(`[GridFS] Stream finished. File ID: ${uploadStream.id}`);
        resolve({
          id: uploadStream.id,
          filename: filename,
          contentType: mimetype
        });
      });
  });
};

const deleteFromGridFS = async (id) => {
  const bucket = getBucket();
  try {
    await bucket.delete(new mongoose.Types.ObjectId(id));
    return true;
  } catch (error) {
    if (error.message.includes('File not found')) {
      // File is already gone, consider it a success
      return true;
    }
    console.error('GridFS delete error:', error);
    return false;
  }
};

module.exports = { getBucket, uploadToGridFS, deleteFromGridFS };
