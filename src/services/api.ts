import axios from "axios";

export async function extraOcr(receipt_url: string) {
  const API_KEY_OCR = process.env.API_KEY_OCR;
  if (!API_KEY_OCR) {
    throw new Error("OCR_SPACE_API_KEY is not set in environment variables.");
  }
  const formData = new FormData();
  formData.append("url", receipt_url);
  formData.append("OCREngine", "2");
  formData.append("detectOrientation", "true");
  formData.append("apikey", API_KEY_OCR);
  try {
    const response = await axios({
      method: "post",
      url: "https://api.ocr.space/parse/image",
      data: formData,
    });
    console.log(response);
    if (response) {
      return response.data.ParsedResults[0].ParsedText;
    }
  } catch (error) {
    console.error(error);
  }
}
