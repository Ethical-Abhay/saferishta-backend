const { createClient } = require('@supabase/supabase-js');
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Supabase connection
const supabase = createClient(
  "https://bjwlhqaaixwqmuwqrriy.supabase.co",
  "sb_publishable_etXxTiuMAEmYXK75ElvBXw_3ONzmsLz"
);

// UID generator
function generateUID() {
  return "SR-" + Date.now();
}

// ✅ CREATE CASE (DB me save karega)
app.post("/create-case", async (req, res) => {
  try {
    const { description } = req.body;

    const uid = generateUID();

    const { data, error } = await supabase
      .from("cases")
      .insert([
        {
          uid,
          description
        }
      ])
      .select();

    if (error) {
      console.log("DB ERROR:", error);
      return res.status(500).json(error);
    }

    res.json(data[0]);

  } catch (err) {
    console.log("SERVER ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ GET CASE (DB se fetch karega)
app.get("/case/:uid", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("cases")
      .select("*")
      .eq("uid", req.params.uid)
      .single();

    if (error) {
      return res.status(404).json({ msg: "Case not found" });
    }

    res.json(data);

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// home
app.get("/", (req, res) => {
  res.send("SafeRishta Backend Running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
app.post("/police-login", async (req, res) => {
  const { badge_id } = req.body;

  const { data, error } = await supabase
    .from("police")
    .select("*")
    .eq("badge_id", badge_id)
    .single();

  if (error || !data) {
    return res.status(401).json({ msg: "Invalid police" });
  }

  res.json({ msg: "Login success", officer: data });
});