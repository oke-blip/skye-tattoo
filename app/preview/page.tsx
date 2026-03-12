import fs from "fs";
import path from "path";
import PreviewClient from "../../src/app/preview/PreviewClient";

type PortfolioCategory = {
  title: string;
  images: string[];
};

function formatPortfolioTitle(folderName: string): string {
  return folderName
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getPreviewPortfolioData(): PortfolioCategory[] {
  const portfolioDir = path.join(
    process.cwd(),
    "public",
    "images",
    "Tattoo Preview"
  );

  if (!fs.existsSync(portfolioDir)) {
    return [];
  }

  const entries = fs.readdirSync(portfolioDir);
  const categories: PortfolioCategory[] = [];

  for (const entry of entries) {
    const fullPath = path.join(portfolioDir, entry);
    if (!fs.statSync(fullPath).isDirectory()) continue;

    const files = fs.readdirSync(fullPath);
    const imageFiles = files
      .filter((file) =>
        [".png", ".jpg", ".jpeg"].some((ext) =>
          file.toLowerCase().endsWith(ext)
        )
      )
      .sort();

    if (imageFiles.length === 0) continue;

    const images = imageFiles.map(
      (file) => `/images/Tattoo Preview/${entry}/${file}`
    );

    categories.push({
      title: formatPortfolioTitle(entry),
      images,
    });
  }

  return categories;
}

export default function PreviewPage() {
  const portfolioData = getPreviewPortfolioData();
  return <PreviewClient portfolioData={portfolioData} />;
}

