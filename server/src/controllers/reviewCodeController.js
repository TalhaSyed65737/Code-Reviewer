const reviewCode = require("../services/aiService");

const reviewController = async (req, res) => {
  try {
     console.log(req.body);
    const { code } = req.body || {};

    if (!code) {

      return res.status(400).json({
        success: false,
        message: "Code is required",
      });
    }

    const review = await reviewCode(code);

    res.status(200).json({
      success: true,
      review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = reviewController;