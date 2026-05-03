import dotenv from "dotenv";
dotenv.config();
import ImageKit from "imagekit";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function fileUpload(file,filename){

    const result = await imagekit.upload({
        file:file,
        fileName:filename
    })
    return result
}


export default {fileUpload};
