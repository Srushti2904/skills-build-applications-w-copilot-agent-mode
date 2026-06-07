import express from 'express';
import mongoose from 'mongoose';

const app = express();
const PORT = Number(process.env.PORT || 8000);
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit';

app.use(express.json());

const fitnessSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    value: { type: Number, required: true }
  },
  { timestamps: true }
);

const Fitness = mongoose.model('Fitness', fitnessSchema);

app.get('/health', (req, res) => {
  return res.json({ status: 'ok', port: PORT });
});

app.get('/api/fitness', async (req, res) => {
  const items = await Fitness.find();
  return res.json(items);
});

app.post('/api/fitness', async (req, res) => {
  const item = await Fitness.create(req.body);
  return res.status(201).json(item);
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`OctoFit Tracker backend listening on http://localhost:${PORT}`);
      console.log(`MongoDB connected at ${MONGO_URI}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  });
