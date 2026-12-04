// // // index.html java script
// // // function add() {
// // //     let a=parseFloat(document.getElementById("num1").value);
// // //     let b=parseFloat(document.getElementById("num2").value);
// // //     let Result=a+b;
// // //     console.log(Result)
// // //     document.getElementById('result').innerText=Result;
// // //     document.body.style.backgroundColor="RED";
// // //     document.getElementById('result').style.color="white";
// // // }
// // // function sub() {
// // //     let a=parseFloat(document.getElementById("num1").value);
// // //     let b=parseFloat(document.getElementById("num2").value);
// // //     let result=a-b;
// // //     console.log(result)
// // //     document.getElementById('result').innerText=result;
// // //     document.body.style.backgroundColor="RED";
// // //     document.getElementById('result').style.color="white";
// // // }
// // // function mul() {
// // //     let a=parseFloat(document.getElementById("num1").value);
// // //     let b=parseFloat(document.getElementById("num2").value);
// // //     let result=a*b;
// // //     console.log(result)
// // //     document.getElementById('result').innerText=result;
// // //     document.body.style.backgroundColor="RED";
// // //     document.getElementById('result').style.color="white";
// // // }
// // // function div() {
// // //     let a=parseFloat(document.getElementById("num1").value);
// // //     let b=parseFloat(document.getElementById("num2").value);
// // //     let result=a/b;
// // //     console.log(result)
// // //     document.getElementById('result').innerText=result;
// // //     document.body.style.backgroundColor="RED";
// // //     document.getElementById('result').style.color="white";
// // // }
// // // //-----------------------------------------------------------------------------------------------------------------------
// // //----converter.html java script----------------------------------------------------------------
// // const primaryInput = document.getElementById('primaryInput');
// // const secondaryInput = document.getElementById('secondaryInput');
// // const primaryUnitLabel = document.getElementById('primaryUnitLabel');
// // const secondaryUnitLabel = document.getElementById('secondaryUnitLabel');
// // const primaryBadge = document.getElementById('primaryBadge');
// // const secondaryBadge = document.getElementById('secondaryBadge');
// // const leftLabel = document.getElementById('leftLabel');
// // const rightLabel = document.getElementById('rightLabel');
// // const scaleBeam = document.getElementById('scaleBeam');
// // const swapBtn = document.getElementById('swapBtn');
// // const formulaText = document.getElementById('formulaText');
// // const copyBtn = document.getElementById('copyBtn');
// // const presetPills = document.querySelectorAll('.preset-pill');

// // const KG_TO_LBS = 2.20462262;
// // let isKgToLbs = true;

// // // Format numbers cleanly (up to 4 decimals without trailing zeros)
// // function formatNumber(num) {
// //   return parseFloat(num.toFixed(4));
// // }

// // // Tilt the visual balance scale dynamically
// // function updateScaleTilt(val1, val2) {
// //   if (!val1 || val1 <= 0) {
// //     scaleBeam.style.transform = 'rotate(0deg)';
// //     return;
// //   }
// //   // Calculate subtle tilt angle capped at ±14 degrees
// //   const diff = val1 - val2;
// //   const angle = Math.max(-14, Math.min(14, diff * 0.15));
// //   scaleBeam.style.transform = `rotate(${-angle}deg)`;
// // }

// // // Convert from Top Input -> Bottom Input
// // function convertPrimaryToSecondary() {
// //   const val = parseFloat(primaryInput.value);
// //   if (isNaN(val) || val < 0) {
// //     secondaryInput.value = '';
// //     updateScaleTilt(0, 0);
// //     return;
// //   }

// //   const converted = isKgToLbs ? val * KG_TO_LBS : val / KG_TO_LBS;
// //   secondaryInput.value = formatNumber(converted);
// //   updateScaleTilt(val, converted);
// // }

// // // Convert from Bottom Input -> Top Input (Two-way binding)
// // function convertSecondaryToPrimary() {
// //   const val = parseFloat(secondaryInput.value);
// //   if (isNaN(val) || val < 0) {
// //     primaryInput.value = '';
// //     updateScaleTilt(0, 0);
// //     return;
// //   }

// //   const converted = isKgToLbs ? val / KG_TO_LBS : val * KG_TO_LBS;
// //   primaryInput.value = formatNumber(converted);
// //   updateScaleTilt(converted, val);
// // }

// // // Swap KG and LBS modes
// // swapBtn.addEventListener('click', () => {
// //   isKgToLbs = !isKgToLbs;

// //   if (isKgToLbs) {
// //     primaryUnitLabel.textContent = 'Kilograms (kg)';
// //     secondaryUnitLabel.textContent = 'Pounds (lbs)';
// //     primaryBadge.textContent = 'KG';
// //     secondaryBadge.textContent = 'LBS';
// //     leftLabel.textContent = 'KG';
// //     rightLabel.textContent = 'LBS';
// //     formulaText.textContent = '1 kg = 2.20462 lbs';
// //   } else {
// //     primaryUnitLabel.textContent = 'Pounds (lbs)';
// //     secondaryUnitLabel.textContent = 'Kilograms (kg)';
// //     primaryBadge.textContent = 'LBS';
// //     secondaryBadge.textContent = 'KG';
// //     leftLabel.textContent = 'LBS';
// //     rightLabel.textContent = 'KG';
// //     formulaText.textContent = '1 lb = 0.453592 kg';
// //   }

// //   // Recalculate using current primary input value
// //   convertPrimaryToSecondary();
// // });

// // // Event Listeners for real-time typing
// // primaryInput.addEventListener('input', convertPrimaryToSecondary);
// // secondaryInput.addEventListener('input', convertSecondaryToPrimary);

// // // Quick-select preset buttons
// // presetPills.forEach(pill => {
// //   pill.addEventListener('click', () => {
// //     primaryInput.value = pill.dataset.val;
// //     convertPrimaryToSecondary();
// //   });
// // });

// // // Copy converted result to clipboard
// // copyBtn.addEventListener('click', () => {
// //   if (!secondaryInput.value) return;
// //   const textToCopy = `${primaryInput.value} ${primaryBadge.textContent.toLowerCase()} = ${secondaryInput.value} ${secondaryBadge.textContent.toLowerCase()}`;
// //   navigator.clipboard.writeText(textToCopy);

// //   copyBtn.textContent = 'Copied!';
// //   setTimeout(() => {
// //     copyBtn.textContent = 'Copy Result';
// //   }, 1500);
// // });
// //----------------validation.html------------------------------------------------------------
// // function check(){
// //   let phone=document.getElementById("phone").value;
// //    if(phone.length!=10){
// //      document.getElementById("msg").innerText="10 number required";
// //   }
// // }
// //------------bmi------------------------------------------------------------------------
// // Built-in Visual Graphics (SVGs) so images never break
// const bodyImages = {
//   // Very thin / skeletal figure
//   underweight: `
//     <svg viewBox="0 0 100 130" fill="none" stroke="#1e40af" stroke-width="4" stroke-linecap="round">
//       <circle cx="50" cy="20" r="12" fill="#93c5fd"/>
//       <line x1="50" y1="32" x2="50" y2="80"/>
//       <line x1="40" y1="45" x2="60" y2="45" stroke-width="2.5"/>
//       <line x1="42" y1="53" x2="58" y2="53" stroke-width="2.5"/>
//       <line x1="44" y1="61" x2="56" y2="61" stroke-width="2.5"/>
//       <line x1="50" y1="40" x2="28" y2="70"/>
//       <line x1="50" y1="40" x2="72" y2="70"/>
//       <line x1="50" y1="80" x2="38" y2="122"/>
//       <line x1="50" y1="80" x2="62" y2="122"/>
//     </svg>`,
  
//   // Balanced, healthy figure
//   normal: `
//     <svg viewBox="0 0 100 130" fill="#166534">
//       <circle cx="50" cy="20" r="13"/>
//       <rect x="38" y="36" width="24" height="44" rx="10"/>
//       <rect x="24" y="38" width="10" height="38" rx="5"/>
//       <rect x="66" y="38" width="10" height="38" rx="5"/>
//       <rect x="39" y="82" width="9" height="42" rx="4"/>
//       <rect x="52" y="82" width="9" height="42" rx="4"/>
//     </svg>`,

//   // Wider torso figure
//   overweight: `
//     <svg viewBox="0 0 100 130" fill="#92400e">
//       <circle cx="50" cy="20" r="13"/>
//       <ellipse cx="50" cy="58" rx="22" ry="24"/>
//       <rect x="18" y="40" width="11" height="38" rx="5"/>
//       <rect x="71" y="40" width="11" height="38" rx="5"/>
//       <rect x="36" y="80" width="11" height="42" rx="5"/>
//       <rect x="53" y="80" width="11" height="42" rx="5"/>
//     </svg>`,

//   // Heavy / large torso figure
//   obese: `
//     <svg viewBox="0 0 100 130" fill="#991b1b">
//       <circle cx="50" cy="20" r="14"/>
//       <ellipse cx="50" cy="59" rx="30" ry="26"/>
//       <rect x="10" y="42" width="12" height="38" rx="6"/>
//       <rect x="78" y="42" width="12" height="38" rx="6"/>
//       <rect x="33" y="81" width="13" height="42" rx="6"/>
//       <rect x="54" y="81" width="13" height="42" rx="6"/>
//     </svg>`
// };

// function calculateBMI() {
//   const weight = parseFloat(document.getElementById("weight").value);
//   const heightCm = parseFloat(document.getElementById("height").value);

//   if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
//     alert("Please enter valid weight and height!");
//     return;
//   }

//   const heightM = heightCm / 100;
//   const bmi = parseFloat((weight / (heightM * heightM)).toFixed(1));

//   const resultBox = document.getElementById("resultBox");
//   const visualContainer = document.getElementById("visualContainer");
//   const bmiValue = document.getElementById("bmiValue");
//   const bmiCategory = document.getElementById("bmiCategory");
//   const suggestionList = document.getElementById("suggestionList");

//   resultBox.className = "result-box";
//   let suggestions = [];

//   if (bmi < 18.5) {
//     resultBox.classList.add("underweight");
//     bmiCategory.textContent = "Underweight";
//     visualContainer.innerHTML = bodyImages.underweight;
//     suggestions = [
//       "Eat more nutritious, calorie-rich foods (nuts, milk, eggs, bananas).",
//       "Eat 5–6 small meals throughout the day instead of 2–3 big ones.",
//       "Do light strength exercises to build healthy muscle."
//     ];
//   } 
//   else if (bmi <= 25 && bmi >= 18.5) {
//     resultBox.classList.add("normal");
//     bmiCategory.textContent = "Normal Weight";
//     visualContainer.innerHTML = bodyImages.normal;
//     suggestions = [
//       "Great job! Keep eating balanced meals with vegetables and protein.",
//       "Walk or stay active for at least 30 minutes daily.",
//       "Drink plenty of water and get good sleep."
//     ];
//   } 
//   else if (bmi <= 29.9 && bmi > 25) {
//     resultBox.classList.add("overweight");
//     bmiCategory.textContent = "Overweight";
//     visualContainer.innerHTML = bodyImages.overweight;
//     suggestions = [
//       "Reduce sugary drinks, fried snacks, and white rice/bread portions.",
//       "Go for a brisk 30-to-45-minute walk every day.",
//       "Fill half your plate with vegetables before eating carbs."
//     ];
//   } 
//   else {
//     resultBox.classList.add("obese");
//     bmiCategory.textContent = "Obese";
//     visualContainer.innerHTML = bodyImages.obese;
//     suggestions = [
//       "Consult a doctor for a safe, personalized weight-loss plan.",
//       "Avoid sugar, junk food, and oily snacks completely.",
//       "Start with gentle, low-impact movement like slow walking or swimming."
//     ];
//   }

//   bmiValue.textContent = `BMI: ${bmi}`;
//   suggestionList.innerHTML = suggestions.map(tip => `<li>${tip}</li>`).join("");
//   resultBox.style.display = "block";
// }
const form = document.getElementById("bmi-form");
const ageInput = document.getElementById("age");
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");

const resultSection = document.getElementById("result-section");
const ageGroupBadge = document.getElementById("age-group-badge");
const visualImage = document.getElementById("visual-image");
const bmiValueEl = document.getElementById("bmi-value");
const bmiCategoryEl = document.getElementById("bmi-category");
const healthyRangeText = document.getElementById("healthy-range-text");
const meterPointer = document.getElementById("meter-pointer");
const suggestionList = document.getElementById("suggestion-list");
const suggestionsBox = document.getElementById("suggestions-box");

// Age-adjusted BMI cutoffs for Children & Teens (Ages 2–19)
// Format: age -> [underMax, normalMax, overMax]
const childBmiTable = {
  2:  [14.7, 17.4, 18.4],
  3:  [14.0, 16.8, 17.8],
  4:  [13.8, 16.2, 17.3],
  5:  [13.7, 16.0, 17.2],
  6:  [13.8, 16.2, 17.4],
  7:  [14.0, 16.6, 18.0],
  8:  [14.2, 17.2, 18.8],
  9:  [14.5, 18.0, 20.0],
  10: [14.9, 18.9, 21.2],
  11: [15.4, 20.0, 22.2],
  12: [16.0, 21.0, 23.2],
  13: [16.6, 21.9, 24.2],
  14: [17.3, 22.8, 25.4],
  15: [17.9, 23.6, 26.4],
  16: [18.5, 24.4, 27.4],
  17: [18.5, 24.9, 28.2],
  18: [18.5, 25.0, 29.2],
  19: [18.5, 25.0, 29.5]
};

// Colorful, unmistakable visual characters for non-English / elderly users
const illustrations = {
  underweight: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgUnder" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#93C5FD"/>
          <stop offset="100%" stop-color="#67E8F9"/>
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="url(#bgUnder)"/>
      <circle cx="100" cy="100" r="82" fill="#EFF6FF" opacity="0.5"/>
      <!-- Very Thin / Skeleton-like Visual -->
      <circle cx="100" cy="52" r="20" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>
      <circle cx="93" cy="50" r="2.5" fill="#1E293B"/>
      <circle cx="107" cy="50" r="2.5" fill="#1E293B"/>
      <path d="M93 61 Q100 56 107 61" stroke="#1E293B" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Skinny torso with visible rib lines -->
      <rect x="88" y="74" width="24" height="58" rx="10" fill="#3B82F6" stroke="#1E293B" stroke-width="3"/>
      <line x1="92" y1="88" x2="108" y2="88" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="92" y1="97" x2="108" y2="97" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="92" y1="106" x2="108" y2="106" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Thin arms & legs -->
      <line x1="88" y1="82" x2="64" y2="112" stroke="#FDE68A" stroke-width="6" stroke-linecap="round"/>
      <line x1="112" y1="82" x2="136" y2="112" stroke="#FDE68A" stroke-width="6" stroke-linecap="round"/>
      <line x1="93" y1="132" x2="90" y2="174" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
      <line x1="107" y1="132" x2="110" y2="174" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
      <!-- Healthy Apple Food Cue -->
      <circle cx="150" cy="144" r="15" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>
      <path d="M150 129 Q155 121 162 124" stroke="#16A34A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>
  `,
  normal: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgNorm" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6EE7B7"/>
          <stop offset="100%" stop-color="#34D399"/>
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="url(#bgNorm)"/>
      <circle cx="100" cy="100" r="82" fill="#ECFDF5" opacity="0.45"/>
      <!-- Celebratory Colorful Sparkles -->
      <circle cx="42" cy="52" r="5" fill="#FBBF24"/>
      <circle cx="158" cy="48" r="6" fill="#EC4899"/>
      <circle cx="44" cy="138" r="4" fill="#3B82F6"/>
      <!-- Happy Face -->
      <circle cx="100" cy="50" r="21" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>
      <circle cx="93" cy="48" r="2.5" fill="#1E293B"/>
      <circle cx="107" cy="48" r="2.5" fill="#1E293B"/>
      <path d="M91 56 Q100 65 109 56" stroke="#1E293B" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- Fit Balanced Body -->
      <path d="M78 75 L122 75 L116 132 L84 132 Z" fill="#059669" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Happy Raised Arms -->
      <line x1="78" y1="82" x2="54" y2="60" stroke="#FDE68A" stroke-width="9" stroke-linecap="round"/>
      <line x1="122" y1="82" x2="146" y2="60" stroke="#FDE68A" stroke-width="9" stroke-linecap="round"/>
      <!-- Strong Legs -->
      <line x1="91" y1="132" x2="88" y2="174" stroke="#1E293B" stroke-width="11" stroke-linecap="round"/>
      <line x1="109" y1="132" x2="112" y2="174" stroke="#1E293B" stroke-width="11" stroke-linecap="round"/>
      <!-- Glowing Heart -->
      <path d="M150 132 C150 124 139 124 139 132 C139 140 150 148 150 148 C150 148 161 140 161 132 C161 124 150 124 150 132 Z" fill="#F43F5E" stroke="#FFFFFF" stroke-width="2"/>
    </svg>
  `,
  overweight: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgOver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="100%" stop-color="#FB923C"/>
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="url(#bgOver)"/>
      <circle cx="100" cy="100" r="82" fill="#FFFBEB" opacity="0.45"/>
      <!-- Head -->
      <circle cx="100" cy="48" r="22" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>
      <circle cx="93" cy="46" r="2.5" fill="#1E293B"/>
      <circle cx="107" cy="46" r="2.5" fill="#1E293B"/>
      <line x1="94" y1="57" x2="106" y2="57" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Wider Round Torso -->
      <ellipse cx="100" cy="106" rx="38" ry="36" fill="#F97316" stroke="#1E293B" stroke-width="3"/>
      <!-- Arms & Legs -->
      <line x1="65" y1="90" x2="48" y2="120" stroke="#FDE68A" stroke-width="11" stroke-linecap="round"/>
      <line x1="135" y1="90" x2="152" y2="120" stroke="#FDE68A" stroke-width="11" stroke-linecap="round"/>
      <line x1="85" y1="138" x2="82" y2="174" stroke="#1E293B" stroke-width="14" stroke-linecap="round"/>
      <line x1="115" y1="138" x2="118" y2="174" stroke="#1E293B" stroke-width="14" stroke-linecap="round"/>
      <!-- Caution Badge -->
      <polygon points="154,130 140,155 168,155" fill="#EA580C" stroke="#FFFFFF" stroke-width="2.5"/>
      <text x="151" y="151" font-size="14" font-weight="bold" fill="#FFFFFF">!</text>
    </svg>
  `,
  obese: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgObese" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDA4AF"/>
          <stop offset="100%" stop-color="#F87171"/>
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="url(#bgObese)"/>
      <circle cx="100" cy="100" r="82" fill="#FEF2F2" opacity="0.45"/>
      <!-- Head -->
      <circle cx="100" cy="46" r="23" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>
      <circle cx="92" cy="44" r="2.5" fill="#1E293B"/>
      <circle cx="108" cy="44" r="2.5" fill="#1E293B"/>
      <path d="M93 56 Q100 51 107 56" stroke="#1E293B" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Heavy Large Torso -->
      <ellipse cx="100" cy="108" rx="50" ry="42" fill="#DC2626" stroke="#1E293B" stroke-width="3"/>
      <!-- Arms & Legs -->
      <line x1="53" y1="92" x2="38" y2="122" stroke="#FDE68A" stroke-width="13" stroke-linecap="round"/>
      <line x1="147" y1="92" x2="162" y2="122" stroke="#FDE68A" stroke-width="13" stroke-linecap="round"/>
      <line x1="80" y1="144" x2="77" y2="175" stroke="#1E293B" stroke-width="16" stroke-linecap="round"/>
      <line x1="120" y1="144" x2="123" y2="175" stroke="#1E293B" stroke-width="16" stroke-linecap="round"/>
      <!-- Medical Care Cross Badge -->
      <circle cx="156" cy="52" r="16" fill="#B91C1C" stroke="#FFFFFF" stroke-width="2.5"/>
      <line x1="156" y1="44" x2="156" y2="60" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <line x1="148" y1="52" x2="164" y2="52" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `
};

// Suggestions tailored to Age Group + BMI Category
function getSuggestions(ageGroup, categoryKey) {
  if (ageGroup === "child") {
    const childTips = {
      underweight: [
        "Offer 3 nutritious meals + 2 healthy snacks (milk, nuts, eggs, bananas).",
        "Include homemade foods rich in protein and healthy ghee/butter.",
        "Encourage outdoor play to build natural appetite and bone strength.",
        "Check with a pediatrician to track steady height and weight growth."
      ],
      normal: [
        "Awesome! Your child is growing in a healthy weight range for their age.",
        "Keep serving colorful fruits, veggies, pulses, and milk every day.",
        "Aim for 60 minutes of active play or sports daily.",
        "Limit mobile/TV screen time and ensure 9–11 hours of good sleep."
      ],
      overweight: [
        "Swap sugary juices, sodas, and chips for fresh fruits and water.",
        "Encourage fun daily physical activities like cycling, cricket, or swimming.",
        "Serve balanced home meals—never put a growing child on strict crash diets.",
        "Keep family mealtimes regular without eating in front of screens."
      ],
      obese: [
        "Visit a pediatrician for a healthy, kid-friendly growth plan.",
        "Remove sugary drinks, sweets, and packaged junk food from daily snacks.",
        "Build active family habits like evening walks or outdoor games.",
        "Focus on healthy habits and steady growth rather than sudden weight loss."
      ]
    };
    return childTips[categoryKey];
  }

  if (ageGroup === "senior") {
    const seniorTips = {
      underweight: [
        "For ages 65+, being too thin increases weakness and fall risk—eat extra protein!",
        "Add soft, easy-to-digest protein like dal, paneer, curd, eggs, or fish.",
        "Eat small, frequent meals and drink milk or nutritious soups.",
        "Do gentle chair or light strength exercises to protect muscles and bones."
      ],
      normal: [
        "Wonderful! A slightly fuller BMI (22–27.5) helps protect seniors' strength and bones.",
        "Enjoy daily gentle walks (20–30 mins) and light stretching for balance.",
        "Include calcium, Vitamin D, and protein in meals to keep muscles strong.",
        "Stay well hydrated and go for regular health checkups."
      ],
      overweight: [
        "Focus on maintaining strength and mobility rather than aggressive dieting.",
        "Take comfortable daily walks and reduce excess fried foods and sweets.",
        "Fill meals with cooked vegetables, whole grains, and lean protein.",
        "Protect joints with low-impact movement like walking or light yoga."
      ],
      obese: [
        "Consult your doctor before starting any diet or exercise plan.",
        "Choose joint-friendly activities like slow walking or gentle water/chair exercises.",
        "Cut down on refined sugar, excess oil, and salty packaged snacks.",
        "Focus on better energy, blood sugar/BP control, and easy movement."
      ]
    };
    return seniorTips[categoryKey];
  }

  // Adult (20–64 years)
  const adultTips = {
    underweight: [
      "Eat 5–6 smaller, calorie- and protein-rich meals throughout the day.",
      "Add eggs, chicken/fish, paneer, lentils, nuts, and peanut butter.",
      "Include healthy fats like olive oil, avocados, or ghee in meals.",
      "Do light strength training 3 times a week to build healthy muscle."
    ],
    normal: [
      "Great job! Maintain a colorful diet with vegetables, fruits, and whole grains.",
      "Stay active with 30–45 minutes of walking, jogging, or exercise daily.",
      "Drink 7–8 glasses of water and aim for 7–8 hours of quality sleep.",
      "Monitor your weight monthly to keep your health on track."
    ],
    overweight: [
      "Cut back on sugary drinks, deep-fried snacks, and refined flour/sweets.",
      "Aim for a brisk 30–45 minute walk or cardio workout every day.",
      "Fill half your plate with salad/vegetables before eating rice or roti.",
      "Avoid heavy late-night dinners right before sleeping."
    ],
    obese: [
      "Speak with a doctor or dietitian for a safe, personalized weight plan.",
      "Start with low-impact exercise like brisk walking, cycling, or swimming.",
      "Strictly limit junk food, sugary beverages, and fried snacks.",
      "Track daily meals and aim for steady, sustainable progress."
    ]
  };
  return adultTips[categoryKey];
}

// Helper to place the meter dot accurately inside the matching color zone
function calculatePointerPosition(bmi, underMax, normalMax, overMax) {
  let pct = 50;
  if (bmi < underMax) {
    const minRef = Math.max(8, underMax - 6);
    pct = 4 + ((bmi - minRef) / (underMax - minRef)) * 20;
    return Math.max(4, Math.min(23, pct));
  } else if (bmi <= normalMax) {
    pct = 26 + ((bmi - underMax) / (normalMax - underMax)) * 22;
    return Math.max(26, Math.min(48, pct));
  } else if (bmi <= overMax) {
    pct = 51 + ((bmi - normalMax) / (overMax - normalMax)) * 22;
    return Math.max(51, Math.min(73, pct));
  } else {
    pct = 76 + ((bmi - overMax) / 10) * 20;
    return Math.max(76, Math.min(96, pct));
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const age = parseInt(ageInput.value, 10);
  const weight = parseFloat(weightInput.value);
  const heightCm = parseFloat(heightInput.value);

  if (isNaN(age) || age < 2 || age > 120) {
    alert("Please enter a valid age between 2 and 120 years.");
    return;
  }

  if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
    alert("Please enter valid positive numbers for weight and height.");
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const bmiRounded = bmi.toFixed(1);

  let ageGroup = "adult";
  let ageLabel = "";
  let underMax = 18.5;
  let normalMax = 25.0;
  let overMax = 29.9;

  // Determine thresholds according to Age
  if (age >= 2 && age <= 19) {
    ageGroup = "child";
    ageLabel = age <= 12 ? `Child (${age} yrs)` : `Teenager (${age} yrs)`;
    [underMax, normalMax, overMax] = childBmiTable[age];
  } else if (age >= 65) {
    ageGroup = "senior";
    ageLabel = `Senior Citizen (${age} yrs)`;
    underMax = 22.0;
    normalMax = 27.5;
    overMax = 31.9;
  } else {
    ageGroup = "adult";
    ageLabel = `Adult (${age} yrs)`;
  }

  let categoryText = "";
  let badgeClass = "";
  let borderColor = "";
  let imageKey = "";

  // Check BMI against the age-specific thresholds
  if (bmi < underMax) {
    console.log("underweight");
    categoryText = "Underweight";
    badgeClass = "bg-underweight";
    borderColor = "#3b82f6";
    imageKey = "underweight";
  } else if (bmi <= normalMax && bmi >= underMax) {
    console.log("normal weight");
    categoryText = "Normal Weight";
    badgeClass = "bg-normal";
    borderColor = "#10b981";
    imageKey = "normal";
  } else if (bmi <= overMax && bmi > normalMax) {
    console.log("over weight");
    categoryText = "Over Weight";
    badgeClass = "bg-overweight";
    borderColor = "#f59e0b";
    imageKey = "overweight";
  } else {
    console.log("obese");
    categoryText = "Obese";
    badgeClass = "bg-obese";
    borderColor = "#ef4444";
    imageKey = "obese";
  }

  // Update UI
  ageGroupBadge.textContent = ageLabel;
  bmiValueEl.textContent = bmiRounded;
  bmiCategoryEl.textContent = categoryText;
  bmiCategoryEl.className = `category-badge ${badgeClass}`;
  healthyRangeText.textContent = `Healthy BMI for age ${age}: ${underMax} – ${normalMax}`;
  visualImage.innerHTML = illustrations[imageKey];

  const pointerPos = calculatePointerPosition(bmi, underMax, normalMax, overMax);
  meterPointer.style.left = `${pointerPos}%`;
  suggestionsBox.style.borderLeftColor = borderColor;

  // Populate suggestions
  const tips = getSuggestions(ageGroup, imageKey);
  suggestionList.innerHTML = "";
  tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    suggestionList.appendChild(li);
  });

  // Reveal result section smoothly
  resultSection.classList.remove("hidden");
});
