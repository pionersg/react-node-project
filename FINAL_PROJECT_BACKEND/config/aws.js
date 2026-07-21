import { S3Client } from "@aws-sdk/client-s3";
import dotenv from "dotenv";

dotenv.config();

console.log({
    region: process.env.AWS_REGION,
    bucket: process.env.AWS_BUCKET,
    key: process.env.AWS_ACCESS_KEY
});

export const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_KEY
    }
});