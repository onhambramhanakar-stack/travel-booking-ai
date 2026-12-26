const profileMap = {
  adventure: ["Mountain", "Beach"],
  commercial: ["City", "Luxury", "Heritage"],
  couple: ["Romantic", "Beach", "Luxury"],
  family: ["Beach", "Mountain", "City"],
  luxury: ["Luxury", "Romantic", "City"]
};

function getConfidence(score) {
  if (score >= 155) {
    return "High";
  }

  if (score >= 130) {
    return "Strong";
  }

  if (score >= 110) {
    return "Stable";
  }

  return "Exploratory";
}

function getValueLabel(item, filters) {
  const budget = Number(filters.budget || 0);

  if (!budget) {
    return "Open budget brief with flexible pricing room.";
  }

  const budgetLeft = budget - item.price;

  if (budgetLeft >= 3000) {
    return "High value package that preserves useful budget headroom.";
  }

  if (budgetLeft >= 1000) {
    return "Comfortable budget fit with room for add-ons or upgrades.";
  }

  if (budgetLeft >= 0) {
    return "Tight but valid fit that uses most of the active spend band.";
  }

  return "Stretch option that may require a higher budget band.";
}

function getTradeoff(item, filters) {
  const budget = Number(filters.budget || 0);
  const days = Number(filters.days || 0);

  if (budget && item.price > budget) {
    return "Above budget, but still worth considering for quality-focused clients.";
  }

  if (days && item.days > days) {
    return "Slightly longer stay than requested, which may affect scheduling flexibility.";
  }

  if (item.type === "Luxury") {
    return "Premium option that fits best when service and presentation matter more than pure savings.";
  }

  return "Balanced option with no major tradeoff for the current brief.";
}

function getSummary(item, filters) {
  const clientType = filters.clientType || "commercial";
  return `${item.destination} is a ${item.type.toLowerCase()} package that suits ${clientType} travel with a ${item.rating} rating and a ${item.days}-day stay profile.`;
}

export function rankPackages(packages, filters) {
  const destination = (filters.destination || "").toLowerCase();
  const days = Number(filters.days || 0);
  const budget = Number(filters.budget || 0);
  const clientType = filters.clientType || "commercial";
  const priority = filters.priority || "balanced";
  const preferredTypes = profileMap[clientType] || [];

  return packages
    .filter((item) => {
      const matchesDestination = !destination || item.destination.toLowerCase().includes(destination);
      const matchesDays = !days || item.days <= days;
      const matchesBudget = !budget || item.price <= budget;
      return matchesDestination && matchesDays && matchesBudget;
    })
    .map((item) => {
      let score = item.rating * 18;
      const reasons = [];

      if (budget) {
        const savings = Math.max(0, budget - item.price);
        score += savings / 120;
        if (item.price <= budget) {
          reasons.push(`Stays within the Rs. ${budget} target`);
        }
      }

      if (days) {
        const durationFit = Math.max(0, 6 - Math.abs(days - item.days)) * 3;
        score += durationFit;
        reasons.push(`Close to the requested ${days}-day duration`);
      }

      if (preferredTypes.includes(item.type)) {
        score += 20;
        reasons.push(`Fits the ${clientType} travel profile`);
      }

      if (destination && item.destination.toLowerCase().includes(destination)) {
        score += 16;
        reasons.push("Matches the target destination");
      }

      if (priority === "rating") {
        score += item.rating * 6;
        reasons.push("Strong rating priority");
      }

      if (priority === "price") {
        score += Math.max(0, (budget || item.price) - item.price) / 100;
        reasons.push("Price-focused recommendation");
      }

      if (priority === "speed") {
        score += Math.max(0, 5 - item.days) * 8;
        reasons.push("Optimized for shorter travel windows");
      }

      if (priority === "balanced") {
        reasons.push("Balanced between value, fit, and rating");
      }

      if (!reasons.length) {
        reasons.push("General fit across destination, duration, and rating profile");
      }

      return {
        ...item,
        score: Number(score.toFixed(2)),
        confidence: getConfidence(score),
        reasons,
        summary: getSummary(item, filters),
        tradeoff: getTradeoff(item, filters),
        valueLabel: getValueLabel(item, filters),
        budgetLeft: budget ? Math.max(0, budget - item.price) : null
      };
    })
    .sort((left, right) => right.score - left.score);
}

export function buildClientSummary(results, filters) {
  if (!results.length) {
    return {
      headline: "No direct recommendation yet",
      summary:
        "Increase the budget, reduce the trip duration, or widen the destination search to unlock more commercial-fit options.",
      bullets: [
        "Budget may be too tight for the destination",
        "Trip duration filter may be too strict",
        "Destination spelling or availability may be limiting the results"
      ]
    };
  }

  const top = results[0];
  const budget = Number(filters.budget || top.price);
  const balance = Math.max(0, budget - top.price);

  return {
    headline: `${top.hotel} is the strongest client match`,
    summary: `${top.destination} delivers a ${top.type.toLowerCase()} travel profile, ${top.rating} rating strength, and keeps about Rs. ${balance} available inside the proposed spend band.`,
    bestFor: [
      `Best for ${filters.clientType || "commercial"} travel`,
      `Recommended for ${filters.days || top.days} day planning`,
      `${top.confidence} AI confidence with score ${top.score}`
    ],
    bullets: [
      `Best for ${filters.clientType || "commercial"} travel`,
      `Recommended for ${filters.days || top.days} day planning`,
      `Commercial score ${top.score}`
    ]
  };
}

export function buildPortfolioSummary(results) {
  if (!results.length) {
    return {
      totalMatches: 0,
      averageRating: 0,
      averagePrice: 0,
      countries: 0,
      topTypes: []
    };
  }

  const totalRating = results.reduce((sum, item) => sum + item.rating, 0);
  const totalPrice = results.reduce((sum, item) => sum + item.price, 0);
  const countries = new Set(results.map((item) => item.country)).size;
  const typeCounts = results.reduce((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + 1;
    return acc;
  }, {});

  const topTypes = Object.entries(typeCounts)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3)
    .map(([type, count]) => `${type} (${count})`);

  return {
    totalMatches: results.length,
    averageRating: (totalRating / results.length).toFixed(1),
    averagePrice: Math.round(totalPrice / results.length),
    countries,
    topTypes
  };
}
