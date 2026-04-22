import "dotenv/config";
import { Storage } from "@google-cloud/storage";

const keyFileName = process.env.KEYFILENAME;
const bucketName = process.env.BUCKET_NAME;
const projectId = process.env.PROJECT_ID;

const storage = new Storage({
  keyFilename: keyFileName,
  projectId: projectId,
});

const bucket = storage.bucket(bucketName);

class StorageService {
  async uploadFiles(files, folder = "others", publicFile = true) {
    try {
      const uploads = files.map((file) => {
        const fileName = `${Date.now()}-${file.originalname}`;
        const blob = bucket.file(`${folder}/${fileName}`);
        const blobStream = blob.createWriteStream({
          resumable: false,
          contentType: file.mimetype,
        });

        return new Promise((resolve, reject) => {
          blobStream.on("error", reject);
          blobStream.on("finish", async () => {
            const url = publicFile
              ? `https://storage.googleapis.com/${bucket.name}/${blob.name}`
              : null;
            resolve({url, fileName: blob.name});
          });
          blobStream.end(file.buffer);
        });
      });
      return await Promise.all(uploads);
    } catch (error) {
      throw new Error("error: upload files");
    }
  }

  async deleteFiles(fileNames = []) {
    try {
      await Promise.all(fileNames.map((name) => bucket.file(name).delete()));
      return { success: true };
    } catch (error) {
      throw new Error("error: delete files");
    }
  }

  async moveFiles(files = [], makePublic = true) {
    try {
      const results = await Promise.all(
        files.map(async ({ oldPath, newPath }) => {
          const fileName = oldPath.split("/").pop();
          const newPathWithTimestamp = `${newPath}/${Date.now()}-${fileName}`;

          await bucket.file(oldPath).move(newPathWithTimestamp);

          return {
            oldPath,
            newPath: newPathWithTimestamp,
            url: `https://storage.googleapis.com/${bucket.name}/${newPathWithTimestamp}`,
          };
        }),
      );
      return results;
    } catch (error) {
      console.error("Move error:", error);
      throw new Error("Error moving files: " + error.message);
    }
  }

  async moveFile(oldPath, newPath, makePublic = true) {
    const results = await this.moveFiles([{ oldPath, newPath }], makePublic);
    return results[0].url;
  }
}

export default new StorageService();
