const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.text({ limit: '10mb' }));

app.post('/axios', async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        error: 'code is required'
      });
    }

    const result = await eval(`(async () => { ${code} })()`);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      response: error.response ? {
        status: error.response.status,
        data: error.response.data
      } : null
    });
  }
});

const PORT = process.env.PORT || 8011;
app.listen(PORT, () => {
  console.log(`Axios API server running on port ${PORT}`);
});
