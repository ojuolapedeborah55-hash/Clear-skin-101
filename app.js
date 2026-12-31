const skinConcernsData = [
  { title: "1. Acne", what: "Inflamed pimples, papules, or deeper bumps caused when hair follicles become clogged with oil and dead skin cells.", causes: "Excess sebum production, clogged pores, C. acnes bacteria overgrowth, and localized inflammation.", factors: "Hormonal fluctuations, stress, heavy pore-clogging cosmetics, friction from phones/pillowcases, and genetics.", care: "Use a gentle pH-balanced cleanser, one targeted acne active, a non-comedogenic moisturizer, and daily sunscreen.", help: "Salicylic acid, benzoyl peroxide (low strength 2.5–5%), azelaic acid, niacinamide, zinc.", irritate: "Harsh physical scrubs, high-percentage alcohol toners, heavy coconut oil, and layering multiple strong acids.", mistakes: "Popping or squeezing pimples, over-washing 4+ times a day, and skipping moisturizer (which triggers more oil).", prevention: "Keep routines consistent for 8–12 weeks, wash pillowcases weekly, and avoid picking at healing spots." },
  { title: "2. Hyperpigmentation", what: "Patches of skin that appear darker than your natural surrounding skin tone due to excess melanin production.", causes: "Overactive pigment-producing cells (melanocytes) triggered by UV rays, heat, or skin inflammation.", factors: "Unprotected sun exposure, hormonal shifts, past breakouts, and skin friction.", care: "Daily broad-spectrum SPF 30+ is mandatory—without sun protection, pigment-fading ingredients cannot work.", help: "Vitamin C, azelaic acid, kojic acid, niacinamide, glycolic acid, lactic acid.", irritate: "Unregulated bleaching creams, lemon juice, undiluted essential oils, and harsh abrasive scrubs.", mistakes: "Skipping sunscreen on cloudy days or applying strong brightening acids every single night without barrier recovery.", prevention: "Reapply sunscreen every 2 hours outdoors and treat breakouts gently before they leave deep pigment." },
  { title: "3. Post-Acne Marks (PIH & PIE)", what: "Flat brown spots (Post-Inflammatory Hyperpigmentation) or pink/red marks (Post-Inflammatory Erythema) left behind after a pimple heals.", causes: "Skin inflammation during a breakout signals extra melanin (brown) or dilated tiny blood vessels (red/pink) during healing.", factors: "Squeezing pimples, sun exposure on healing blemishes, and deeper skin tones (more prone to brown PIH).", care: "Soothe residual inflammation first, protect with daily SPF, and slowly introduce gentle pigment-evening ingredients.", help: "Azelaic acid, niacinamide, centella asiatica, vitamin C, panthenol, alpha arbutin.", irritate: "Picking at scabs, harsh exfoliating brushes, and high-heat steam on red marks.", mistakes: "Confusing flat post-acne marks with active pimples and drying them out with harsh spot treatments.", prevention: "Use hydrocolloid pimple patches instead of squeezing, and apply SPF daily." },
  { title: "4. Dark Spots", what: "Localized areas of concentrated melanin (such as sun spots or age spots) often appearing on cheeks, forehead, and hands.", causes: "Cumulative ultraviolet (UV) exposure over time stimulating localized clusters of melanin.", factors: "Sun exposure without SPF, heat exposure, and natural skin aging.", care: "Combine daily mineral or chemical sunscreen with antioxidant protection in the morning and gentle cell turnover at night.", help: "Vitamin C, kojic acid, azelaic acid, lactic acid, niacinamide.", irritate: "Irritating fragrances in sun-exposed skin, harsh physical peels, and unverified lightening products.", mistakes: "Expecting dark spots to vanish in 3 days—melanin turnover naturally takes 4 to 12 weeks.", prevention: "Wear wide-brimmed hats and broad-spectrum SPF 30–50 every morning." },
  { title: "5. Closed Comedones", what: "Small, flesh-colored or slightly white bumps under the skin surface that do not have an open pore.", causes: "Dead skin cells and sebum trapped beneath a closed hair follicle opening.", factors: "Rich or comedogenic moisturizers, heavy hair products transferring onto the forehead, and slow skin cell shedding.", care: "Encourage gentle, regular exfoliation to bring trapped buildup to the surface without damaging the barrier.", help: "Salicylic acid, lactic acid, glycolic acid, azelaic acid.", irritate: "Heavy butters (like raw shea or cocoa butter on the face), thick silicones if prone to clogging, and squeezing.", mistakes: "Trying to pop closed comedones—because there is no opening, squeezing forces inflammation deeper.", prevention: "Use lightweight gel-cream moisturizers and cleanse thoroughly after sweating." },
  { title: "6. Blackheads", what: "Open pores clogged with oil and dead skin that turn dark at the surface when exposed to oxygen (not trapped dirt).", causes: "Excess oil mixing with dead skin inside an open pore, oxidizing into a dark plug when air hits it.", factors: "Oily T-zone, enlarged pores, humid weather, and incomplete makeup or sunscreen removal.", care: "Use oil-soluble exfoliants that dissolve buildup inside the pore lining gently over time.", help: "Salicylic acid (BHA), niacinamide, clay masks (once weekly), gentle oil cleansing.", irritate: "Aggressive pore strips, sharp metal extractor tools used at home, and gritty walnut scrubs.", mistakes: "Scrubbing harder—blackheads sit inside the pore, so surface scrubbing only irritates healthy skin.", prevention: "Use salicylic acid 2–3 nights a week and niacinamide to help balance oil flow." },
  { title: "7. Whiteheads", what: "Small, round bumps with a white or yellowish center where trapped oil and dead skin sit just beneath a thin layer of skin.", causes: "Blocked pores containing sebum and dead skin cells with mild localized congestion.", factors: "Hormonal changes, occlusive skincare products, and irregular cleansing.", care: "Cleanse gently, use targeted pore-clearing ingredients, and protect healing spots with hydrocolloid patches.", help: "Salicylic acid, benzoyl peroxide, azelaic acid, niacinamide.", irritate: "Poking with unsterilized needles, drying toothpaste hacks, and heavy oils.", mistakes: "Over-drying the entire face with strong spot treatments instead of applying only where needed.", prevention: "Keep a consistent, non-comedogenic morning and evening routine." },
  { title: "8. Uneven Skin Tone", what: "Skin that looks patchy, blotchy, or dull with subtle variations in redness, shadow, or pigmentation.", causes: "A combination of mild sun damage, dryness, lingering inflammation, and sluggish surface cell renewal.", factors: "Inconsistent sunscreen use, dehydration, pollution, and lack of sleep.", care: "Focus on hydration, antioxidant defense, gentle chemical exfoliation (1–2x weekly), and daily sun protection.", help: "Vitamin C, niacinamide, lactic acid, azelaic acid, hyaluronic acid.", irritate: "Over-exfoliating every day, harsh soaps with high pH, and skipping moisturizer.", mistakes: "Buying 5 brightening serums at once instead of mastering hydration + Vitamin C + SPF.", prevention: "Protect skin from UV rays and oxidative stress every morning." },
  { title: "9. Dryness", what: "A skin type characterized by a natural lack of oil (lipids), leaving skin feeling rough, tight, or flaky.", causes: "Underactive sebaceous (oil) glands unable to produce enough natural lipids to seal moisture in.", factors: "Genetics, cold or dry weather, hot showers, aging, and harsh foaming cleansers.", care: "Switch to a creamy, non-foaming cleanser and layer humectants under rich lipid-replenishing creams.", help: "Ceramides, hyaluronic acid, panthenol, squalane, glycerin, shea butter.", irritate: "Foaming sulfate cleansers, denatured alcohol, frequent clay masks, and strong retinoids/acids.", mistakes: "Washing the face with hot water or cleansing twice in the morning when skin already lacks oil.", prevention: "Apply moisturizer onto damp skin within 60 seconds of washing." },
  { title: "10. Dehydration", what: "A temporary skin condition where skin lacks water (even oily skin can be dehydrated!), causing fine crinkly lines and dullness.", causes: "Rapid water loss through the top layer of skin (transepidermal water loss) faster than it is replaced.", factors: "Air conditioning, dry climates, over-exfoliation, harsh cleansers, and low water intake.", care: "Flood skin with water-binding humectants on damp skin, then lock them in with a barrier moisturizer.", help: "Hyaluronic acid, panthenol, glycerin, centella asiatica, ceramides.", irritate: "Applying hyaluronic acid onto bone-dry skin in dry air without sealing it with a moisturizer.", mistakes: "Treating tight, shiny dehydrated skin like oily acne skin with harsh drying products.", prevention: "Mist or leave skin slightly damp before applying hydrating serums and creams." },
  { title: "11. Excess Oiliness", what: "Overproduction of sebum that leaves skin looking shiny within an hour or two of washing.", causes: "Overactive sebaceous glands stimulated by genetics, hormones, or rebound dryness from harsh products.", factors: "Hot humid weather, puberty/hormones, stripping cleansers, and skipping moisturizer.", care: "Use a gentle gel cleanser, oil-regulating ingredients, and a lightweight water-gel moisturizer.", help: "Niacinamide, salicylic acid, zinc, green tea extract, lightweight hyaluronic acid.", irritate: "Bar soaps, rubbing alcohol, heavy greasy creams, and blotting aggressively with rough paper.", mistakes: "Skipping moisturizer—dehydrated oily skin actually pumps out even more oil to compensate.", prevention: "Balance oil gently with niacinamide (2–5%) and oil-free gel hydration." },
  { title: "12. Skin Texture", what: "Rough, bumpy, or uneven skin surface that catches light irregularly instead of feeling smooth.", causes: "Buildup of dead skin cells, clogged pores, dehydration, or past acne scarring.", factors: "Insufficient gentle exfoliation, sun damage, dry patches, and congestion.", care: "Alternate hydrating barrier nights with gentle chemical exfoliation (1–3 nights per week).", help: "Lactic acid, glycolic acid, salicylic acid, niacinamide, ceramides.", irritate: "Rough sugar/salt face scrubs, daily acid peels, and using exfoliants on irritated skin.", mistakes: "Exfoliating every single night—over-exfoliated skin becomes inflamed, shiny, and even bumpier.", prevention: "Keep skin well-hydrated and exfoliate slowly (start once a week)." },
  { title: "13. Sensitive Skin", what: "Skin that reacts quickly with stinging, burning, redness, or itching when exposed to new products or weather shifts.", causes: "Heightened nerve endings in the skin and a thinner or easily disrupted outer protective layer.", factors: "Fragrance, essential oils, sudden temperature changes, harsh surfactants, and genetics.", care: "Keep routines minimal (3–4 fragrance-free steps) and patch-test every new product on the jawline for 48 hours.", help: "Centella asiatica, panthenol, ceramides, colloidal oatmeal, zinc.", irritate: "Synthetic perfumes, essential oils (peppermint, citrus, lavender), strong acids, and witch hazel.", mistakes: "Trying 5 trendy products at once without knowing which one triggers irritation.", prevention: "Choose fragrance-free, hypoallergenic formulas with calming barrier ingredients." },
  { title: "14. Damaged Skin Barrier", what: "When your skin's outermost protective shield (stratum corneum) develops microscopic cracks, causing stinging, redness, flakiness, and sudden breakouts.", causes: "Overusing exfoliating acids, retinoids, harsh scrubs, or stripping cleansers faster than skin can rebuild lipids.", factors: "Layering too many actives, extreme weather, hot water, and skipping moisturizer.", care: "STOP all exfoliants, retinoids, and Vitamin C for 2–4 weeks. Use only a gentle cleanser, soothing barrier cream, and SPF.", help: "Ceramides, panthenol (Vitamin B5), centella asiatica, glycerin, petrolatum/shea sealants.", irritate: "ALL acids (glycolic, salicylic, lactic), benzoyl peroxide, scrubs, fragrance, and foaming cleansers.", mistakes: "Adding more acne treatments when barrier damage causes tiny irritation bumps.", prevention: "Respect rest days between active treatments and never layer multiple strong actives together." }
];

const ingredientsData = [
  { name: "Niacinamide (Vitamin B3)", does: "Strengthens the skin barrier, helps regulate excess oil, visibly refines pores, and softens uneven tone.", helps: "Excess oiliness, enlarged pores, uneven skin tone, post-acne marks, weakened barrier.", types: "All skin types (especially oily, combination, and blemish-prone).", sideEffects: "Mild flushing or tiny bumps if used at very high concentrations (10%+).", safeUse: "Start with 2% to 5% strength once or twice daily. Very safe for beginners and teens.", avoidMix: "Generally plays well with everything; if sensitive, avoid layering at the exact same time as strong pure Vitamin C." },
  { name: "Salicylic Acid (BHA)", does: "An oil-soluble exfoliant that travels inside pores to dissolve trapped sebum and dead skin cells.", helps: "Blackheads, whiteheads, closed comedones, acne, excess oiliness.", types: "Oily, combination, and acne-prone skin.", sideEffects: "Dryness, peeling, or irritation if used too frequently.", safeUse: "Use 0.5% to 2% leave-on (2–3 nights/week) or as a gentle wash. Teens should start 1–2x weekly.", avoidMix: "Do not combine in the same routine with glycolic/lactic acid, retinoids, or benzoyl peroxide." },
  { name: "Glycolic Acid (AHA)", does: "A small-molecule water-soluble acid that loosens dead surface skin cells for smoother texture and brighter tone.", helps: "Skin texture, dark spots, hyperpigmentation, dullness.", types: "Normal, dry, and resilient combination skin.", sideEffects: "Stinging, redness, and increased sun sensitivity.", safeUse: "Use 5% to 8% at night only, 1–2 times per week. Always wear SPF the next morning. Not ideal for young teens.", avoidMix: "Never layer with salicylic acid, lactic acid, retinoids, or pure Vitamin C." },
  { name: "Lactic Acid (AHA)", does: "A gentler, larger-molecule exfoliating acid that smooths rough texture while attracting moisture.", helps: "Dryness, uneven skin tone, mild texture, post-acne marks.", types: "Dry, normal, and mildly sensitive skin.", sideEffects: "Mild tingling or sun sensitivity if overused.", safeUse: "Use 5% at night, 1–2 times per week, followed by moisturizer and morning sunscreen.", avoidMix: "Avoid layering with other exfoliating acids, benzoyl peroxide, or retinoids." },
  { name: "Hyaluronic Acid", does: "A powerful humectant that binds water to the outer layers of skin for plump, bouncy hydration.", helps: "Dehydration, dryness, tight skin, dullness.", types: "All skin types, including sensitive and oily skin.", sideEffects: "Can feel slightly drying if applied onto dry skin in very dry air without a moisturizer on top.", safeUse: "Apply onto slightly damp skin morning and night, then immediately seal with moisturizer. Safe for all ages.", avoidMix: "Safe to combine with virtually every skincare ingredient." },
  { name: "Vitamin C (L-Ascorbic Acid / Derivatives)", does: "An antioxidant that protects against environmental stress, supports collagen, and brightens dark spots.", helps: "Dark spots, hyperpigmentation, uneven skin tone, dullness.", types: "Normal, dry, and combination skin (use gentle derivatives for sensitive skin).", sideEffects: "Tingling, redness, or oxidation irritation if formula is too acidic or expired.", safeUse: "Apply in the morning before moisturizer and sunscreen. Beginners can start with gentle derivatives.", avoidMix: "Avoid layering directly with benzoyl peroxide or strong exfoliating acids." },
  { name: "Kojic Acid", does: "Helps slow down excess melanin production to gradually fade stubborn dark spots and post-acne marks.", helps: "Hyperpigmentation, dark spots, post-acne marks.", types: "Normal, oily, and combination skin.", sideEffects: "Contact irritation, dryness, or redness if used too often.", safeUse: "Use in low concentrations (1% or less) once daily or every other day, paired with strict daily SPF.", avoidMix: "Do not layer with strong AHA/BHA exfoliants or benzoyl peroxide." },
  { name: "Azelaic Acid", does: "Calms visible redness, gently clears pores, and fades both brown post-acne marks and pink spots.", helps: "Acne, post-acne marks, hyperpigmentation, uneven tone, sensitive/redness-prone skin.", types: "All skin types, including sensitive and blemish-prone skin.", sideEffects: "Mild temporary itching or tingling during the first week of use.", safeUse: "Use 10% suspension once daily or every other day over moisturizer if sensitive. Safe for teens and adults.", avoidMix: "Avoid stacking with strong glycolic or salicylic acids until skin adjusts." },
  { name: "Ceramides", does: "Essential skin-identical lipids that fill gaps between skin cells to seal in moisture and repair the barrier.", helps: "Damaged skin barrier, dryness, sensitive skin, dehydration.", types: "All skin types—especially dry, sensitive, or irritated skin.", sideEffects: "Virtually none when formulated in non-comedogenic creams.", safeUse: "Use morning and night every day. Safe for all ages.", avoidMix: "Compatible with all skincare ingredients—ideal for buffering stronger actives." },
  { name: "Panthenol (Pro-Vitamin B5)", does: "Attracts hydration, soothes redness, and speeds up comfort and recovery for stressed skin.", helps: "Damaged skin barrier, sensitive skin, dehydration, dryness.", types: "All skin types.", sideEffects: "Extremely rare; very well tolerated.", safeUse: "Use daily in serums or moisturizers, morning and night. Safe for all ages.", avoidMix: "Compatible with all skincare ingredients." },
  { name: "Zinc (Zinc PCA / Zinc Oxide)", does: "Calms skin inflammation, helps balance oil production, and (as Zinc Oxide) provides gentle UV protection.", helps: "Acne, excess oiliness, sensitive skin, sun protection.", types: "Oily, sensitive, and blemish-prone skin.", sideEffects: "Mineral zinc oxide sunscreens can leave a slight white cast on deeper skin tones unless tinted.", safeUse: "Use daily in serums (Zinc PCA) or mineral sunscreens (Zinc Oxide). Safe for all ages.", avoidMix: "Compatible with all skincare ingredients." },
  { name: "Benzoyl Peroxide", does: "Targets acne-causing bacteria inside pores and helps clear inflamed pimples.", helps: "Inflamed acne, whiteheads.", types: "Oily and acne-prone skin.", sideEffects: "Dryness, peeling, redness, and bleaches colored towels or pillowcases.", safeUse: "Stick to gentle 2.5% to 5% strength (short-contact wash is best for teens/beginners). Avoid 10% high strength.", avoidMix: "Never mix with Vitamin C, retinoids, or exfoliating acids in the same routine." },
  { name: "Centella Asiatica (Cica)", does: "A calming botanical extract rich in antioxidants that reduces visible redness and supports barrier healing.", helps: "Sensitive skin, damaged skin barrier, post-acne redness.", types: "All skin types, especially reactive or irritated skin.", sideEffects: "Very rare; soothing and gentle.", safeUse: "Use morning and night in toners, serums, or creams. Safe for all ages.", avoidMix: "Compatible with all skincare ingredients." }
];

const realProductsData = [
  { id: "p1", name: "Hydrating Facial Cleanser", brand: "CeraVe", category: "Cleanser", skinTypes: ["Dry", "Normal", "Sensitive", "Combination"], keyIngredients: "Ceramides, Hyaluronic Acid, Glycerin", does: "Cleanses dirt and oil without stripping your skin barrier.", drawbacks: "Does not foam; may not remove heavy waterproof makeup alone." },
  { id: "p2", name: "Foaming Facial Cleanser", brand: "CeraVe", category: "Cleanser", skinTypes: ["Oily", "Combination"], keyIngredients: "Ceramides, Niacinamide, Hyaluronic Acid", does: "Removes excess sebum and refreshes oily T-zones gently.", drawbacks: "Can feel slightly tight on very dry or compromised skin." },
  { id: "p3", name: "2% BHA Liquid Exfoliant", brand: "Paula's Choice", category: "Treatment", skinTypes: ["Oily", "Combination"], keyIngredients: "Salicylic Acid (2%), Green Tea Extract", does: "Unclogs pores, smooths closed comedones, and reduces blackheads.", drawbacks: "Can cause dryness or irritation if used daily right away—start 2x/week." },
  { id: "p4", name: "Azelaic Acid Suspension 10%", brand: "The Ordinary", category: "Treatment", skinTypes: ["Oily", "Combination", "Sensitive", "Normal"], keyIngredients: "Azelaic Acid (10%)", does: "Brightens uneven skin tone, fades post-acne marks, and calms redness.", drawbacks: "Silicone-heavy texture can pill if layered over thick serums." },
  { id: "p5", name: "Cicaplast Baume B5+", brand: "La Roche-Posay", category: "Moisturizer", skinTypes: ["Dry", "Sensitive", "Normal"], keyIngredients: "Panthenol (5%), Madecassoside (Centella), Zinc", does: "Soothes irritated skin and repairs a damaged skin barrier rapidly.", drawbacks: "Rich, thick texture can feel heavy on very oily skin during daytime." },
  { id: "p6", name: "Daily Facial Moisturizer (Fragrance-Free)", brand: "Vanicream", category: "Moisturizer", skinTypes: ["Sensitive", "Dry", "Combination", "Normal"], keyIngredients: "Hyaluronic Acid, Ceramides, Squalane", does: "Lightweight, non-irritating daily hydration free of dyes, fragrance, and parabens.", drawbacks: "Very basic formula without added brightening or acne actives." },
  { id: "p7", name: "Relief Sun : Rice + Probiotics SPF50+", brand: "Beauty of Joseon", category: "Sunscreen", skinTypes: ["Dry", "Normal", "Combination", "Sensitive"], keyIngredients: "Niacinamide, Rice Extract, Chemical UV Filters", does: "Provides high broad-spectrum UV protection with zero white cast and a dewy finish.", drawbacks: "May feel slightly too moisturizing for extremely oily skin in humid weather." }
];
let profile = JSON.parse(localStorage.getItem('clear_profile') || 'null') || {
  name: 'Friend', skinType: 'Combination', concerns: ['Uneven skin tone'],
  experience: 'Beginner', goal: 'Healthy, clear glow', sensitivities: 'None', products: 'Cleanser, Moisturizer'
};

let currentQuizStep = 1, currentLessonIndex = 0, selectedPhotoBase64 = null, compareIds = [], journalCompareIndices = [];

function showScreen(id) {
  ['screen-welcome', 'screen-auth', 'screen-quiz', 'app-main'].forEach(s => {
    document.getElementById(s).classList.toggle('hidden', s !== id);
  });
}

function openAuth(mode) {
  document.getElementById('authTitle').textContent = mode === 'login' ? 'Welcome Back' : 'Create Your Account';
  showScreen('screen-auth');
}

function completeAuth() {
  const nameVal = document.getElementById('userNameInput').value.trim();
  if (nameVal) profile.name = nameVal;
  saveProfile();
  startOnboarding();
}

const skinTypes = [
  { name: 'Oily', desc: 'Shiny T-zone and cheeks, prone to enlarged pores' },
  { name: 'Dry', desc: 'Feels tight, flaky, or rough after washing' },
  { name: 'Combination', desc: 'Oily forehead/nose with normal or dry cheeks' },
  { name: 'Normal', desc: 'Balanced moisture, rarely irritated or overly shiny' },
  { name: 'Sensitive', desc: 'Easily turns red, stings, or reacts to new products' }
];
const concernList = [
  'Acne & blemishes', 'Dark spots & hyperpigmentation', 'Post-acne marks',
  'Closed comedones & blackheads', 'Dryness & dehydration', 'Excess oiliness',
  'Uneven skin texture', 'Damaged skin barrier'
];
const expLevels = ['Beginner (Keep it simple)', 'Intermediate (Know basic actives)', 'Experienced (Comfortable with routines)'];

function renderQuizOptions() {
  document.getElementById('skinTypeOptions').innerHTML = skinTypes.map(t => `
    <div class="option-card ${profile.skinType === t.name ? 'selected' : ''}" onclick="selectSkinType('${t.name}')">
      <div><span class="option-title">${t.name}</span><span class="option-sub">${t.desc}</span></div>
      <span>${profile.skinType === t.name ? '✓' : ''}</span>
    </div>`).join('');
  document.getElementById('concernOptions').innerHTML = concernList.map(c => `
    <div class="option-card ${profile.concerns.includes(c) ? 'selected' : ''}" onclick="toggleConcern('${c}')">
      <span class="option-title">${c}</span><span>${profile.concerns.includes(c) ? '✓' : '+'}</span>
    </div>`).join('');
  document.getElementById('experienceOptions').innerHTML = expLevels.map(e => `
    <div class="option-card ${profile.experience === e ? 'selected' : ''}" onclick="selectExp('${e}')">
      <span class="option-title">${e}</span><span>${profile.experience === e ? '✓' : ''}</span>
    </div>`).join('');
}

function selectSkinType(type) { profile.skinType = type; renderQuizOptions(); }
function toggleConcern(c) {
  profile.concerns = profile.concerns.includes(c) ? profile.concerns.filter(x => x !== c) : [...profile.concerns, c];
  renderQuizOptions();
}
function selectExp(e) { profile.experience = e; renderQuizOptions(); }

function startOnboarding() { currentQuizStep = 1; updateQuizUI(); renderQuizOptions(); showScreen('screen-quiz'); }
function updateQuizUI() {
  for (let i = 1; i <= 4; i++) {
    document.getElementById('quiz-' + i).classList.toggle('hidden', i !== currentQuizStep);
    document.getElementById('dot-' + i).classList.toggle('active', i <= currentQuizStep);
  }
  document.getElementById('quizNextBtn').textContent = currentQuizStep === 4 ? 'FINISH & SAVE' : 'NEXT';
}
function nextQuizStep() {
  if (currentQuizStep === 3) { const g = document.getElementById('skinGoalInput').value.trim(); if (g) profile.goal = g; }
  if (currentQuizStep < 4) { currentQuizStep++; updateQuizUI(); }
  else {
    const sens = document.getElementById('sensitivityInput').value.trim();
    const prod = document.getElementById('currentProdInput').value.trim();
    if (sens) profile.sensitivities = sens;
    if (prod) profile.products = prod;
    saveProfile();
    regenerateDefaultRoutine();
    enterMainApp();
  }
}
function prevQuizStep() { if (currentQuizStep > 1) { currentQuizStep--; updateQuizUI(); } else showScreen('screen-welcome'); }
function saveProfile() { localStorage.setItem('clear_profile', JSON.stringify(profile)); }

function enterMainApp() {
  document.getElementById('welcomeUserHeading').textContent = `Hello, ${profile.name}`;
  document.getElementById('profileNameDisplay').textContent = profile.name;
  document.getElementById('summarySkinType').textContent = `${profile.skinType} Skin • ${profile.experience.split(' ')[0]}`;
  document.getElementById('summaryConcerns').textContent = `Focus: ${profile.concerns.join(', ') || 'General Care'}`;
  document.getElementById('profileDetailsText').innerHTML = `<strong>Type:</strong> ${profile.skinType}<br><strong>Concerns:</strong> ${profile.concerns.join(', ')}<br><strong>Goal:</strong> ${profile.goal}<br><strong>Sensitivities:</strong> ${profile.sensitivities}`;
  document.getElementById('geminiApiKeyInput').value = localStorage.getItem('clear_gemini_key') || '';
  document.getElementById('journalDateInput').valueAsDate = new Date();
  updatePremiumUI(); renderConcernsList(); renderIngredients();
  if (!localStorage.getItem('clear_routine')) regenerateDefaultRoutine();
  renderRoutine(); renderProducts(); renderFavorites(); renderHistory(); renderJournal();
  showScreen('app-main');
}

function switchNav(tab) {
  ['home', 'analysis', 'learn', 'routine', 'profile'].forEach(t => {
    document.getElementById('tab-' + t).classList.toggle('hidden', t !== tab);
    document.getElementById('nav-' + t).classList.toggle('active', t === tab);
  });
}

function saveApiKey() { localStorage.setItem('clear_gemini_key', document.getElementById('geminiApiKeyInput').value.trim()); }
function handlePhotoSelect(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    selectedPhotoBase64 = e.target.result;
    document.getElementById('photoPreviewBox').innerHTML = `<img src="${selectedPhotoBase64}" alt="Skin preview" />`;
    document.getElementById('photoPrivacyRow').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}
function deleteCurrentPhoto() {
  selectedPhotoBase64 = null;
  document.getElementById('photoPreviewBox').innerHTML = `<span style="color:var(--blue-accent); font-size:0.9rem; font-weight:600;">Photo deleted from session</span>`;
  document.getElementById('photoPrivacyRow').classList.add('hidden');
}

async function runRealAiAnalysis() {
  const apiKey = document.getElementById('geminiApiKeyInput').value.trim();
  if (!selectedPhotoBase64) { alert("Please take or upload a face photo first."); return; }
  if (!apiKey) { alert("Please paste your free Google Gemini API key from google.com first."); return; }
  const btn = document.getElementById('analyzeBtn');
  btn.textContent = "Analyzing visual patterns..."; btn.disabled = true;
  try {
    const base64Data = selectedPhotoBase64.split(',')[1];
    const mimeType = selectedPhotoBase64.split(';')[0].split(':')[1];
    const promptText = `You are an educational skincare assistant inside CLEAR. Analyze this facial photo for visible surface patterns ONLY (acne-like blemishes, dark spots/post-acne marks, uneven tone, visible dryness, oiliness, texture irregularities, or possible clogged pores). User Skin Type: ${profile.skinType}. Sensitivities: ${profile.sensitivities}. RULES: Never diagnose diseases. Explain that photos cannot establish a medical diagnosis. Format cleanly in HTML using <div class="report-block"> sections covering: What it might be, Common causes, Contributing factors, Gentle care approaches, Supportive ingredients, and When to see a dermatologist.`;
    const response = await fetch(`https://googleapis.com{apiKey}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: promptText }, { inline_data: { mime_type: mimeType, data: base64Data } }] }] })
    });
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    const aiHtml = data.candidates[0].content.parts[0].text.replace(/```html|```/g, '');
    document.getElementById('aiReportOutput').innerHTML = aiHtml;
    document.getElementById('aiReportCard').classList.remove('hidden');
    const history = JSON.parse(localStorage.getItem('clear_analysis_history') || '[]');
    history.unshift({ date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), html: aiHtml });
    localStorage.setItem('clear_analysis_history', JSON.stringify(history.slice(0, 10)));
    renderHistory();
  } catch (err) { alert("AI Analysis Error: " + err.message); }
  finally { btn.textContent = "✨ Analyze Skin Photo"; btn.disabled = false; }
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem('clear_analysis_history') || '[]');
  const el = document.getElementById('analysisHistoryList');
  el.innerHTML = history.length ? history.map(h => `<div class="report-block"><strong>Report • ${h.date}</strong><div style="margin-top:6px; font-size:0.85rem;">${h.html}</div></div>`).join('') : '<p style="margin:0;">No saved reports yet.</p>';
}
function clearAnalysisHistory() { localStorage.removeItem('clear_analysis_history'); renderHistory(); }

function regenerateDefaultRoutine() {
  const isDryOrSens = ['Dry', 'Sensitive'].includes(profile.skinType);
  const hasAcne = profile.concerns.some(c => c.includes('Acne') || c.includes('blackheads'));
  const hasPigment = profile.concerns.some(c => c.includes('Dark spots') || c.includes('Post-acne') || c.includes('Uneven'));
  const am = [
    { step: "1. Cleanser", name: isDryOrSens ? "Creamy Hydrating Cleanser" : "Gentle pH-Balanced Gel Cleanser", why: "Removes overnight sweat and excess sebum without stripping your protective barrier.", done: false },
    { step: "2. Treatment", name: hasPigment ? "Gentle Vitamin C or Niacinamide (2–5%) Serum" : "Hydrating Hyaluronic Acid + Panthenol Serum", why: "Supports antioxidant defense, calm hydration, and even skin tone.", done: false },
    { step: "3. Moisturizer", name: isDryOrSens ? "Ceramide Barrier Repair Cream" : "Lightweight Oil-Free Gel-Cream Moisturizer", why: "Locks in hydration so skin stays balanced all day.", done: false },
    { step: "4. Sunscreen", name: "Broad-Spectrum SPF 30–50 Sunscreen", why: "Essential daily protection against UV damage, dark spots, and premature aging.", done: false }
  ];
  let pmTreatment = { step: "2. Treatment", name: "Soothing Centella & Niacinamide Serum", why: "Calms daily stress and supports healthy barrier recovery overnight.", done: false };
  if (profile.concerns.includes('Damaged skin barrier') || profile.skinType === 'Sensitive') pmTreatment = { step: "2. Treatment", name: "Barrier Recovery Serum (Panthenol + Centella)", why: "Keeps routine gentle with zero irritating acids while skin barrier strengthens.", done: false };
  else if (hasAcne) pmTreatment = { step: "2. Treatment", name: "Salicylic Acid 2% (2–3 nights/week only)", why: "Gently dissolves trapped oil inside pores; rest nights use plain moisturizer.", done: false };
  else if (hasPigment) pmTreatment = { step: "2. Treatment", name: "Azelaic Acid 10% Suspension", why: "Gently fades post-acne marks and uneven tone with minimal irritation.", done: false };
  const pm = [
    { step: "1. Cleanser", name: "Gentle Daily Facial Cleanser", why: "Dissolves sunscreen, pollution, and daily oil buildup cleanly.", done: false },
    pmTreatment,
    { step: "3. Moisturizer", name: "Nourishing Ceramide Night Moisturizer", why: "Prevents overnight water loss while skin naturally repairs itself.", done: false }
  ];
  localStorage.setItem('clear_routine', JSON.stringify({ am, pm }));
  renderRoutine();
}

function renderRoutine() {
  const data = JSON.parse(localStorage.getItem('clear_routine') || '{"am":[],"pm":[]}');
  document.getElementById('routineProfileBadge').textContent = `BUILT FOR ${profile.skinType.toUpperCase()} SKIN`;
  const buildList = (list, period) => list.map((item, idx) => `
    <div class="routine-step">
      <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleRoutineStep('${period}', ${idx})" />
      <div style="flex:1;"><span class="step-badge">${item.step}</span><strong style="display:block; margin-top:4px; font-size:0.93rem;">${item.name}</strong><span style="font-size:0.82rem; color:var(--text-muted); display:block; margin-top:2px;">${item.why}</span></div>
      <button class="btn btn-outline btn-sm" onclick="removeRoutineStep('${period}', ${idx})">✕</button>
    </div>`).join('');
  document.getElementById('amRoutineList').innerHTML = buildList(data.am, 'am');
  document.getElementById('pmRoutineList').innerHTML = buildList(data.pm, 'pm');
}
function toggleRoutineStep(period, idx) { const d = JSON.parse(localStorage.getItem('clear_routine')); d[period][idx].done = !d[period][idx].done; localStorage.setItem('clear_routine', JSON.stringify(d)); }
function removeRoutineStep(period, idx) { const d = JSON.parse(localStorage.getItem('clear_routine')); d[period].splice(idx, 1); localStorage.setItem('clear_routine', JSON.stringify(d)); renderRoutine(); }
function addCustomStep() {
  const period = document.getElementById('customTimeSelect').value;
  const name = document.getElementById('customStepName').value.trim();
  const why = document.getElementById('customStepWhy').value.trim() || "Custom user-added step.";
  if (!name) { alert("Please enter a product name."); return; }
  const d = JSON.parse(localStorage.getItem('clear_routine'));
  d[period].push({ step: `${d[period].length + 1}. Custom`, name, why, done: false });
  localStorage.setItem('clear_routine', JSON.stringify(d));
  document.getElementById('customStepName').value = ''; document.getElementById('customStepWhy').value = '';
  renderRoutine();
}
function switchRoutineMode(mode) {
  ['routine', 'products', 'journal'].forEach(m => {
    document.getElementById('sub-' + m + '-btn').classList.toggle('active', m === mode);
    document.getElementById('routine-' + m + '-view').classList.toggle('hidden', m !== mode);
  });
}

function renderProducts() {
  const filter = document.getElementById('prodFilterType').value;
  const favs = JSON.parse(localStorage.getItem('clear_fav_products') || '[]');
  const filtered = filter === 'all' ? realProductsData : realProductsData.filter(p => p.skinTypes.includes(filter));
  document.getElementById('productsContainer').innerHTML = filtered.map(p => `
    <div class="card">
      <span class="pill">${p.brand.toUpperCase()} • ${p.category.toUpperCase()}</span>
      <h3>${p.name}</h3>
      <p><strong>Key Ingredients:</strong> ${p.keyIngredients}</p>
      <p><strong>Designed to do:</strong> ${p.does}</p>
      <p><strong>Suitable for:</strong> ${p.skinTypes.join(', ')}</p>
      <p style="font-size:0.82rem; color:#9B2C2C;"><strong>Potential drawbacks:</strong> ${p.drawbacks}</p>
      <div class="prod-actions">
        <button class="btn btn-outline btn-sm" onclick="toggleFavorite('${p.id}')">${favs.includes(p.id) ? '❤️ Saved' : '🤍 Save'}</button>
        <button class="btn btn-outline btn-sm" onclick="toggleCompare('${p.id}')">${compareIds.includes(p.id) ? '✓ Comparing' : '⚖️ Compare'}</button>
      </div>
    </div>`).join('');
}
function toggleFavorite(id) {
  let favs = JSON.parse(localStorage.getItem('clear_fav_products') || '[]');
  favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
  localStorage.setItem('clear_fav_products', JSON.stringify(favs)); renderProducts(); renderFavorites();
}
function renderFavorites() {
  const favs = JSON.parse(localStorage.getItem('clear_fav_products') || '[]');
  const items = realProductsData.filter(p => favs.includes(p.id));
  document.getElementById('savedFavoritesList').innerHTML = items.length ? items.map(i => `<p style="margin:4px 0;">• <strong>${i.brand}</strong> — ${i.name}</p>`).join('') : '<p style="margin:0;">No favorite products saved yet.</p>';
}
function toggleCompare(id) {
  if (compareIds.includes(id)) compareIds = compareIds.filter(x => x !== id);
  else { if (compareIds.length >= 2) compareIds.shift(); compareIds.push(id); }
  renderProducts();
  const box = document.getElementById('compareBox');
  if (!compareIds.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  const sel = realProductsData.filter(p => compareIds.includes(p.id));
  document.getElementById('compareContent').innerHTML = `<div class="compare-grid">` + sel.map(s => `<div class="compare-col"><strong>${s.brand} ${s.name}</strong><br><span style="font-size:0.75rem; color:var(--blue-accent);">${s.category}</span><br><br><strong>Actives:</strong> ${s.keyIngredients}<br><strong>Best for:</strong> ${s.skinTypes.join(', ')}</div>`).join('') + `</div>`;
}
function clearCompare() { compareIds = []; document.getElementById('compareBox').classList.add('hidden'); renderProducts(); }

function saveJournalEntry() {
  const dateVal = document.getElementById('journalDateInput').value || new Date().toISOString().split('T')[0];
  const prods = document.getElementById('journalProductsInput').value.trim();
  const notes = document.getElementById('journalNotesInput').value.trim();
  const fileInput = document.getElementById('journalPhotoInput');
  const finalize = (photoData) => {
    const entries = JSON.parse(localStorage.getItem('clear_journal') || '[]');
    entries.unshift({ date: dateVal, products: prods || 'Standard routine', notes: notes || 'Routine completed.', photo: photoData });
    try { localStorage.setItem('clear_journal', JSON.stringify(entries.slice(0, 15))); }
    catch (e) { alert("Storage full—delete older entries first."); return; }
    document.getElementById('journalProductsInput').value = ''; document.getElementById('journalNotesInput').value = ''; fileInput.value = '';
    renderJournal();
  };
  if (fileInput.files && fileInput.files[0]) { const r = new FileReader(); r.onload = (e) => finalize(e.target.result); r.readAsDataURL(fileInput.files[0]); }
  else finalize(null);
}
function renderJournal() {
  const entries = JSON.parse(localStorage.getItem('clear_journal') || '[]');
  document.getElementById('journalEntriesList').innerHTML = entries.length ? entries.map((entry, idx) => `
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <strong>📅 ${entry.date}</strong>
        <div><button class="btn btn-outline btn-sm" onclick="toggleJournalCompare(${idx})">Compare</button> <button class="btn btn-outline btn-sm" onclick="deleteJournalEntry(${idx})">✕</button></div>
      </div>
      ${entry.photo ? `<img src="${entry.photo}" class="journal-img" />` : ''}
      <p style="margin-bottom:4px;"><strong>Products:</strong> ${entry.products}</p>
      <p style="margin:0;"><strong>Observations:</strong> ${entry.notes}</p>
    </div>`).join('') : '<p>No journal entries yet.</p>';
}
function deleteJournalEntry(idx) { const e = JSON.parse(localStorage.getItem('clear_journal') || '[]'); e.splice(idx, 1); localStorage.setItem('clear_journal', JSON.stringify(e)); clearJournalCompare(); renderJournal(); }
function toggleJournalCompare(idx) {
  if (journalCompareIndices.includes(idx)) journalCompareIndices = journalCompareIndices.filter(x => x !== idx);
  else { if (journalCompareIndices.length >= 2) journalCompareIndices.shift(); journalCompareIndices.push(idx); }
  const entries = JSON.parse(localStorage.getItem('clear_journal') || '[]');
  const box = document.getElementById('journalCompareBox');
  if (!journalCompareIndices.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  document.getElementById('journalCompareGrid').innerHTML = journalCompareIndices.map(i => {
    const e = entries[i]; if (!e) return '';
    return `<div class="compare-col"><strong>${e.date}</strong>${e.photo ? `<img src="${e.photo}" style="width:100%; height:110px; object-fit:cover; border-radius:8px; margin:6px 0;" />` : ''}<p style="font-size:0.78rem; margin:0;">${e.notes}</p></div>`;
  }).join('');
}
function clearJournalCompare() { journalCompareIndices = []; document.getElementById('journalCompareBox').classList.add('hidden'); }

function switchLearnMode(mode) {
  document.getElementById('sub-concerns-btn').classList.toggle('active', mode === 'concerns');
  document.getElementById('sub-ingredients-btn').classList.toggle('active', mode === 'ingredients');
  document.getElementById('learn-concerns-list').classList.toggle('hidden', mode !== 'concerns');
  document.getElementById('learn-lesson-reader').classList.add('hidden');
  document.getElementById('learn-ingredients-view').classList.toggle('hidden', mode !== 'ingredients');
}
function renderConcernsList() {
  document.getElementById('concernsContainer').innerHTML = skinConcernsData.map((item, idx) => `
    <div class="topic-item" onclick="openLesson(${idx})"><div><span class="topic-num">${idx + 1}/14</span><strong>${item.title.replace(/^\d+\.\s*/, '')}</strong></div><span style="color:var(--blue-accent); font-weight:bold;">Read →</span></div>`).join('');
}
function openLesson(index) {
  currentLessonIndex = index; const item = skinConcernsData[index];
  document.getElementById('learn-concerns-list').classList.add('hidden');
  document.getElementById('learn-lesson-reader').classList.remove('hidden');
  document.getElementById('lessonCardContent').innerHTML = `
    <span class="pill">LESSON ${index + 1} OF 14</span><h2>${item.title}</h2>
    <div class="lesson-section"><span class="lesson-label">What It Is</span><p style="margin:0;">${item.what}</p></div>
    <div class="lesson-section"><span class="lesson-label">Common Causes</span><p style="margin:0;">${item.causes}</p></div>
    <div class="lesson-section"><span class="lesson-label">Contributing Factors</span><p style="margin:0;">${item.factors}</p></div>
    <div class="lesson-section"><span class="lesson-label">How to Care For It</span><p style="margin:0;">${item.care}</p></div>
    <div class="lesson-section"><span class="lesson-label">Ingredients That May Help</span><p style="margin:0; color:#2B6CB0; font-weight:600;">${item.help}</p></div>
    <div class="lesson-section"><span class="lesson-label">Ingredients That May Irritate</span><p style="margin:0; color:#9B2C2C;">${item.irritate}</p></div>
    <div class="lesson-section"><span class="lesson-label">Common Mistakes</span><p style="margin:0;">${item.mistakes}</p></div>
    <div class="lesson-section"><span class="lesson-label">Prevention & Maintenance</span><p style="margin:0;">${item.prevention}</p></div>`;
  document.getElementById('lessonPrevBtn').disabled = (index === 0);
  document.getElementById('lessonNextBtn').textContent = (index === skinConcernsData.length - 1) ? 'FINISH' : 'NEXT →';
  window.scrollTo(0, 0);
}
function stepLesson(delta) { const n = currentLessonIndex + delta; if (n >= 0 && n < skinConcernsData.length) openLesson(n); else if (n >= skinConcernsData.length) closeLesson(); }
function closeLesson() { document.getElementById('learn-lesson-reader').classList.add('hidden'); document.getElementById('learn-concerns-list').classList.remove('hidden'); }

function renderIngredients() {
  const q = (document.getElementById('ingredientSearch').value || '').toLowerCase();
  const filtered = ingredientsData.filter(i => i.name.toLowerCase().includes(q) || i.helps.toLowerCase().includes(q) || i.does.toLowerCase().includes(q));
  document.getElementById('ingredientsContainer').innerHTML = filtered.map(ing => `
    <div class="card"><span class="pill">ACTIVE / SUPPORT INGREDIENT</span><h3>${ing.name}</h3><p><strong>What it does:</strong> ${ing.does}</p><p><strong>Helps with:</strong> ${ing.helps}</p><p><strong>Suitable for:</strong> ${ing.types}</p><p><strong>Safe use:</strong> ${ing.safeUse}</p><p style="font-size:0.84rem; color:#6E737A;"><strong>Possible side effects:</strong> ${ing.sideEffects}</p><div class="warn-box"><strong>⚠️ Mixing Note:</strong> ${ing.avoidMix}</div></div>`).join('') || '<p>No matching ingredients found.</p>';
}

function updatePremiumUI() {
  const isPrem = localStorage.getItem('clear_is_premium') === 'true';
  document.getElementById('homeAdSlot').classList.toggle('hidden', isPrem);
  if (isPrem) document.getElementById('premiumUpgradeBtn').textContent = '✓ CLEAR Premium Active (Ad-Free)';
}
function handlePremiumUpgrade() { alert("Connect your $10 USD payment link (Flutterwave, Selar, or Gumroad) inside handlePremiumUpgrade() to collect live payments!"); }
function deleteAllAccountData() { if (confirm("Erase all local data and reset account?")) { localStorage.clear(); location.reload(); } }

let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; document.getElementById('installBanner').classList.remove('hidden'); });
function triggerInstall() {
  if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; document.getElementById('installBanner').classList.add('hidden'); }
  else alert('Tap the 3 dots (⋮) at the top right of Chrome and select "Add to Home screen"!');
}

if (localStorage.getItem('clear_profile')) enterMainApp();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
