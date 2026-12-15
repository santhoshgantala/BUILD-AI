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
    `;
});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}
