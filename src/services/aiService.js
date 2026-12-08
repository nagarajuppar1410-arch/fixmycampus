export function analyzeComplaint(description) {
  const text = description.toLowerCase();

  let category = "Other";
  let priority = "Normal";

  if (text.includes("water") || text.includes("leak")) {
    category = "Water Supply";
  } else if (text.includes("light") || text.includes("electricity")) {
    category = "Electricity";
  } else if (text.includes("clean") || text.includes("garbage")) {
    category = "Cleanliness";
  } else if (text.includes("projector") || text.includes("computer")) {
    category = "Technology";
  }

  if (
    text.includes("urgent") ||
    text.includes("danger") ||
    text.includes("emergency")
  ) {
    priority = "High";
  }

  return { category, priority };
}