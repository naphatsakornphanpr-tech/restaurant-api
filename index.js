import express from 'express';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

app.use(cors());
app.use(express.json());

// API: ดึงเมนูทั้งหมด
app.get('/api/menus', async (req, res) => {
  const { data, error } = await supabase
    .from('menus')
    .select('*, categories(name)');
  
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// API: เพิ่มเมนูใหม่
app.post('/api/menus', async (req, res) => {
  const { name, price, category_id, description } = req.body;
  const { data, error } = await supabase
    .from('menus')
    .insert([{ name, price, category_id, description }])
    .select();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// สำหรับ Vercel: ต้อง Export app
export default app;

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));