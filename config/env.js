import { config } from "dotenv";

// Aktif ortama göre .env dosyasını yükle
config({
  path: `.env.${process.env.NODE_ENV || "development"}.local`,
});

// process burada gayet tanımlıdır çünkü Node ortamındayız
export const {
  PORT,
  NODE_ENV,
  DB_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  ARCJET_KEY,
  ARCJET_ENV,
  QSTASH_TOKEN,
  QSTASH_URL,
  SERVER_URL
} = process.env;
