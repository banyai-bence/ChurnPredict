# ChurnPredict

![ChurnPredict Social Preview](dokumentaciok/social-preview-kep/churnpredict-social-preview.jpg)

**Készítette:** Bányai Bence és Bessenyei Barnabás  
**Osztály:** 13/C

**Backend elindítása**
Fusson a Docker Desktop
cd backend
docker compose up -d
npm run dev

**Backend leállítása (regisztrált userek megmaradásával)**
npm run dev terminálba Ctrl + C
backend mappából
docker compose down

**Backend leállítása (regisztrált userek törlésével)**
npm run dev terminálba Ctrl + C
backend mappából
docker compose down -v
