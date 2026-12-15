const buildingForm = document.getElementById("buildingForm");
const result = document.getElementById("result");

buildingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const projectName =
        document.getElementById("projectName").value.trim();

    const area = Number(document.getElementById("area").value);

    const floors =
        Number(document.getElementById("floors").value);

    const bedrooms =
        Number(document.getElementById("bedrooms").value);

    const style =
        document.getElementById("style").value;

    if (!projectName || !Number.isFinite(area) || area < 100) {
        alert("Please enter valid building details.");
        return;
    }

    const totalArea = area * floors;

    // Illustrative rate only. Replace with local project rates.
    const estimatedRate = 1800;
    const estimatedCost = totalArea * estimatedRate;

    result.innerHTML = `
        <div class="result-content">
            <p class="tagline">YOUR BUILDING CONCEPT</p>

            <h2>${escapeHTML(projectName)}</h2>

            <p><strong>Plot Area:</strong> ${area} sq. ft.</p>

            <p><strong>Number of Floors:</strong> ${floors}</p>

            <p><strong>Bedrooms:</strong> ${bedrooms}</p>

            <p><strong>Design Style:</strong> ${style}</p>

            <p><strong>Total Floor Area:</strong>
                ${totalArea.toLocaleString("en-IN")} sq. ft.
            </p>

            <div class="cost">
                ₹${estimatedCost.toLocaleString("en-IN")}
            </div>

            <p><strong>Preliminary Cost Estimate</strong></p>

            <p class="note">
                This is an illustrative calculation using
                ₹1,800 per sq. ft. Actual costs depend on location,
                materials, labour and professional specifications.
            </p>

            <hr style="margin:20px 0;">

            <h3>Suggested Planning Checklist</h3>

            <p>✓ Prepare a site-specific floor plan.</p>
            <p>✓ Review room sizes and building layout.</p>
            <p>✓ Select suitable construction materials.</p>
            <p>✓ Consult a qualified building professional.</p>

            <p class="note">
                This concept is for initial planning only,
                not a construction-ready architectural or
                structural design.
            </p>
        </div>
    });
    // BUILD-AI 2D FLOOR PLAN GENERATOR

function generateFloorPlan() {
  const length = Number(document.getElementById("plotLength").value);
  const width = Number(document.getElementById("plotWidth").value);
  const bedrooms = Number(document.getElementById("bedrooms").value);

  const result = document.getElementById("floorPlanResult");

  if (length < 15 || width < 15 || !length || !width) {
    result.innerHTML = "<p>Please enter valid plot length and width (at least 15 feet).</p>";
    return;
  }

  const rooms = [
    "Living Room",
    "Kitchen",
    "Bedroom 1",
    "Bedroom 2"
  ];

  if (bedrooms === 3) {
    rooms.push("Bedroom 3");
  }

  rooms.push("Bathroom", "Dining Area");

  const cols = 2;
  const rows = Math.ceil(rooms.length / cols);
  const cellW = 280;
  const cellH = 150;
  const svgW = cols * cellW;
  const svgH = rows * cellH;

  let roomShapes = "";

  rooms.forEach((room, index) => {
    const x = (index % cols) * cellW;
    const y = Math.floor(index / cols) * cellH;

    roomShapes += `
      <rect x="${x}" y="${y}" width="${cellW}"
        height="${cellH}" fill="#f8fafc"
        stroke="#172554" stroke-width="4"/>
      <text x="${x + cellW / 2}"
        y="${y + cellH / 2}"
        text-anchor="middle"
        dominant-baseline="middle"
        font-size="18" fill="#172554">
        ${room}
      </text>
    `;
  });

  result.innerHTML = `
    <h3>Your Sample 2D Floor Plan</h3>
    <p>Plot: ${length} ft × ${width} ft</p>
    <div style="overflow-x:auto">
      <svg viewBox="0 0 ${svgW} ${svgH}"
        width="100%" style="max-width:600px"
        xmlns="http://www.w3.org/2000/svg">
        ${roomShapes}
      </svg>
    </div>
    <p>Bedrooms: ${bedrooms}</p>
    <small>Concept layout only. Not a construction-ready architectural plan.</small>
  `;
}
}

