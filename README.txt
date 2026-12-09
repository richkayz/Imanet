IMANET Concepts - original website images

src/assets/brand/      logo
src/assets/portfolio/  hero, service, product and portfolio photos
public/favicon.png     browser-tab icon
IMAGE-MAP.csv          each image, the Lovable pointer file it replaces, and whether the site code imports it

Using them in a standalone Vite project
1. Copy src/assets and public into the project.
2. For each import such as
     import photo from "@/assets/portfolio/concert-truck.png.asset.json";
     <img src={photo.url} />
   change it to
     import photo from "@/assets/portfolio/concert-truck.png";
     <img src={photo} />
   Take the real filename from IMAGE-MAP.csv: some pointer files have no extension in their name
   (bamboo-bottles.asset.json is bamboo-bottles.jpeg).
3. Delete the *.asset.json files.
