import multer from "multer";

const storage = multer.memoryStorage();

const imageFilter = (req, file, cb) => {
  const allowedMimes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only JPEG, PNG and WebP are allowed."));
  }
};

const uploadImage = multer({
  storage,
  fileFilter: imageFilter,
  limits: {fileSize: 5 * 1024 * 1024},
});

export const uploadSingleCover = uploadImage.single('cover');
export const uploadSingleAvatar = uploadImage.single('avatar');
export const uploadMangaPages = uploadImage.array('pages');


