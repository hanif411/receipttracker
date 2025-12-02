export function cleanJsonString(str: any) {
  return str
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
}
