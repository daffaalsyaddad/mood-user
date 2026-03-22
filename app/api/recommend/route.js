import {
  foods,
  responseTemplates,
  budgetResponses,
  noMatchResponses,
  emptyResponses,
} from "@/app/data/foodData";

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getBudgetTier(budget) {
  if (budget <= 5000) return "ultraLow";
  if (budget <= 12000) return "low";
  if (budget <= 25000) return "medium";
  return "high";
}

function generateReason(food, mood, budget) {
  const templates = responseTemplates[mood] || responseTemplates.kenyang;
  const template = getRandomItem(templates);

  const reasons = [];

  if (food.priceMax <= budget * 0.7) {
    reasons.push("harganya ramah banget di kantong");
  } else if (food.priceMin <= budget) {
    reasons.push("pas di budget kamu");
  }

  if (food.moods.includes(mood)) {
    const moodReasons = {
      pedas: "pedesnya nampol bgt",
      manis: "manisnya pas bikin mood naik",
      ringan: "ringan tapi tetep nagih",
      kenyang: "porsinya bikin kenyang poll",
    };
    reasons.push(moodReasons[mood] || "cocok banget sama mood kamu");
  }

  const reasonText = reasons.length > 0 ? reasons.join(" + ") : "enak banget sih ini";

  return template
    .replace("{food}", food.name)
    .replace("{reason}", reasonText);
}

export async function POST(request) {
  try {
    const { budget, mood, preferences = [] } = await request.json();

    if (!budget || !mood) {
      return Response.json(
        { error: "Budget dan mood wajib diisi!" },
        { status: 400 }
      );
    }

    // Simulate AI thinking time (0.8 - 1.5s)
    await new Promise((resolve) =>
      setTimeout(resolve, 800 + Math.random() * 700)
    );

    // Filter foods by budget
    let candidates = foods.filter((food) => food.priceMin <= budget);

    // Edge case: nothing in budget
    if (candidates.length === 0) {
      const budgetTier = getBudgetTier(budget);
      return Response.json({
        success: true,
        budgetMessage: getRandomItem(emptyResponses),
        recommendations: [],
        alternatives: foods
          .sort((a, b) => a.priceMin - b.priceMin)
          .slice(0, 2)
          .map((food) => ({
            food,
            reason: `Budget-nya kurang dikit nih, ${food.name} mulai dari ${new Intl.NumberFormat("id-ID").format(food.priceMin)} 🙏`,
          })),
      });
    }

    // Score each candidate
    const scored = candidates.map((food) => {
      let score = 0;

      // Mood match (highest priority)
      if (food.moods.includes(mood)) {
        score += 10;
      }

      // Category / preference match
      if (preferences.length > 0) {
        const matchCount = preferences.filter((p) =>
          food.categories.includes(p)
        ).length;
        score += matchCount * 5;
      }

      // Price efficiency (prefer foods that fit comfortably in budget)
      if (food.priceMax <= budget) {
        score += 3; // Fully within budget
      }
      if (food.priceMin <= budget * 0.5) {
        score += 2; // Very affordable
      }

      // Small random factor for variety
      score += Math.random() * 2;

      return { food, score };
    });

    // Sort by score
    scored.sort((a, b) => b.score - a.score);

    // Check if top results have mood match
    const hasMoodMatch = scored[0]?.score >= 10;

    // Take top 1-3 results
    const topResults = scored.slice(0, 3);

    // Generate response
    const budgetTier = getBudgetTier(budget);
    const budgetMessage = getRandomItem(budgetResponses[budgetTier]);

    const recommendations = topResults.map(({ food }) => ({
      food,
      reason: generateReason(food, mood, budget),
    }));

    // Get alternatives (next best options not in top results)
    const topIds = topResults.map((r) => r.food.id);
    const alternatives = scored
      .filter((s) => !topIds.includes(s.food.id))
      .slice(0, 2)
      .map(({ food }) => ({
        food,
        reason: `${food.emoji} ${food.name} juga bisa jadi pilihan (${new Intl.NumberFormat("id-ID").format(food.priceMin)}–${new Intl.NumberFormat("id-ID").format(food.priceMax)})`,
      }));

    return Response.json({
      success: true,
      budgetMessage,
      moodNote: !hasMoodMatch ? getRandomItem(noMatchResponses) : null,
      recommendations,
      alternatives,
    });
  } catch (error) {
    return Response.json(
      { error: "Waduh ada error nih, coba lagi ya! 😅" },
      { status: 500 }
    );
  }
}
