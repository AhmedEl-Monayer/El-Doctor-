// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = 'dpjxv2bfv';
const CLOUDINARY_UPLOAD_PRESET = 'ml_default';

function uploadToCloudinary(resourceType = 'video') {
  return new Promise((resolve, reject) => {
    const widget = cloudinary.createUploadWidget(
      {
        cloudName: CLOUDINARY_CLOUD_NAME,
        uploadPreset: CLOUDINARY_UPLOAD_PRESET,
        resourceType: resourceType,
        maxFileSize: 200000000,
        sources: ['local', 'url'],
        multiple: false,
        clientAllowedFormats: resourceType === 'video' ? ['mp4', 'mov', 'avi', 'webm', 'mkv'] : ['pdf', 'doc', 'docx']
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }
        if (result.event === 'success') {
          resolve(result.info.secure_url);
        }
      }
    );
    widget.open();
  });
}
