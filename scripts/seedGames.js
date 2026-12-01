import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../src/firebase/config.js";

const IMGBB_API_KEY = "aa3654a6d52d827f53465bb6dc10cb32";
const ENDPOINT = "https://api.imgbb.com/1/upload";

const uploadLocalImageToImgBB = async (relativeImagePath) => {
  const cleanPath = relativeImagePath.replace(/^\/+/, "");
  const fullPath = resolve("public", cleanPath);
  const buffer = await readFile(fullPath);

  const body = new URLSearchParams();
  body.append("image", buffer.toString("base64"));

  const response = await fetch(`${ENDPOINT}?key=${IMGBB_API_KEY}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "User-Agent": "Mozilla/5.0",
    },
    body,
  });

  const text = await response.text();
  if (!response.ok) {
    throw new Error(
      `ImgBB respondió HTTP ${response.status} para ${cleanPath}: ${text.slice(0, 200)}`
    );
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(
      `ImgBB no devolvió JSON para ${cleanPath}: ${text.slice(0, 200)}`
    );
  }

  if (!data.success) {
    throw new Error(`ImgBB falló para ${cleanPath}`);
  }

  return data.data.url;
};

const seedGames = async () => {
  const filePath = resolve("public/data/games.json");
  const raw = await readFile(filePath, "utf-8");
  const games = JSON.parse(raw);

  const productsRef = collection(db, "products");
  const existingSnapshot = await getDocs(productsRef);
  const existingByTitle = new Map(
    existingSnapshot.docs.map((item) => [
      item.data().title,
      { id: item.id, ...item.data() },
    ])
  );

  let created = 0;
  let updated = 0;
  let skipped = 0;
  let imgbbDown = false;

  const resolveImage = async (relativePath) => {
    if (!relativePath?.startsWith("/img/") || imgbbDown) {
      return relativePath;
    }

    try {
      return await uploadLocalImageToImgBB(relativePath);
    } catch (error) {
      imgbbDown = true;
      console.warn(
        `⚠️ ImgBB no disponible (${error.message.split(":")[0]}). Usando rutas locales /img/games/...`
      );
      return relativePath;
    }
  };

  for (const game of games) {
    const gameData = { ...game };
    delete gameData.id;

    const existing = existingByTitle.get(gameData.title);

    if (existing) {
      if (existing.image?.startsWith("/img/") && !imgbbDown) {
        const imageUrl = await resolveImage(gameData.image);
        if (imageUrl !== existing.image) {
          await updateDoc(doc(productsRef, existing.id), { image: imageUrl });
          updated++;
          console.log(`~ Imagen actualizada a ImgBB: ${gameData.title}`);
          continue;
        }
      }
      skipped++;
      continue;
    }

    const imageUrl = await resolveImage(gameData.image);
    await addDoc(productsRef, { ...gameData, image: imageUrl });
    created++;
    console.log(`+ Cargado: ${gameData.title}`);
  }

  console.log(
    `\nListo: ${created} subidos, ${updated} actualizados a ImgBB, ${skipped} omitidos.`
  );
  globalThis.process.exit(0);
};

seedGames().catch((error) => {
  console.error("Error al subir los juegos:", error);
  globalThis.process.exit(1);
});
