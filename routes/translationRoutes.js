const express = require('express');
const router = express.Router();
const axios = require('axios');

// POST /api/translate
router.post('/', async (req, res) => {
  try {
    const { text, targetLang } = req.body;

    if (!text || !targetLang) {
      return res.status(400).json({ msg: "Text and targetLang required" });
    }

    const response = await axios.post(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`
    );

    const translatedText = response.data[0][0][0];

    res.json({ translatedText });

  } catch (error) {
    console.error("TRANSLATE ERROR ❌", error.message);
    res.status(500).json({ msg: "Translation failed" });
  }
});

module.exports = router;