![AgriAI](https://img.shields.io/badge/AgriAI_2.0-Ghana-08794e?style=for-the-badge)

# AgriAI · Farming advice in six languages

Ask a question by voice or text in **English, Twi, Ga, Ewe, Hausa or French**. AgriAI combines crop photos, local weather, market prices and cited web results in a farming assistant built for Ghana.

[Open AgriAI](https://agriai-uskl.onrender.com) · [Feature guide](../README.md) · [Deployment](../DEPLOYMENT.md) · [MIT](../LICENSE)

## Try a field question

> I grow maize near Tamale. The rains are two weeks late. What should I check before planting, and which parts depend on this week's forecast?

Compare the answer with the forecast date and local extension guidance. If you're testing translation, ask again in another language and check that the crop, location and timing stay the same. Treat a photo assessment as a lead to investigate, not a confirmed diagnosis.

## Develop locally

```sh
npm install
cp .env.example .env.local
# Configure services using the root guide before starting.
npm run dev
```

Open [localhost:3000](http://localhost:3000). The [app](../app) contains the Next.js routes; [components](../components) holds the interface. Run `npm run typecheck` and `npm run lint` before submitting changes.

For language corrections, include the original phrase, suggested wording and region. Remove identifying details from field photos.
