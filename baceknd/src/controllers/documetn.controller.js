import { extractPDFText } from "../services/pdf.services.js";

export const uploadFileController = async (req, res) => {
  try {
    const file = req.files?.[0];

    if (!file) {
      return res.status(400).json({
        message: "Please upload a PDF"
      });
    }

    const extractText = await extractPDFText(file.buffer);

    console.log(extractText);

    return res.status(200).json({
      message: "PDF text extracted successfully",
      text: extractText
    });

  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};