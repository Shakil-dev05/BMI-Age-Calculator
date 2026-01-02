// Tab Switch Function Start //
function switchTab(tab) {
    const tabs = document.querySelectorAll('.tab-btn');
    const calculators = document.querySelectorAll('.calculator-card');
    
    tabs.forEach(t => t.classList.remove('active'));
    calculators.forEach(c => c.classList.remove('active'));
    
    if (tab === 'bmi') {
        tabs[0].classList.add('active');
        document.getElementById('bmi-calculator').classList.add('active');
    } else {
        tabs[1].classList.add('active');
        document.getElementById('age-calculator').classList.add('active');
    }
}
// Tab Switch Function End //

// BMI Calculator Function Start //
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const heightFeet = parseFloat(document.getElementById('heightFeet').value);
    const heightInches = parseFloat(document.getElementById('heightInches').value) || 0;

    if (!weight || !heightFeet) {
        alert('দয়া করে ওজন এবং উচ্চতা দিন');
        return;
    }

    const totalInches = (heightFeet * 12) + heightInches;
    const heightMeters = totalInches * 0.0254;
    const bmi = weight / (heightMeters * heightMeters);

    let category, gradient, advice, icon;

    if (bmi < 18.5) {
        category = 'Underweight';
        gradient = 'linear-gradient(135deg, #60a5fa 0%, #06b6d4 100%)';
        advice = 'আপনার ওজন কম। পুষ্টিকর খাবার খান এবং ক্যালরি বাড়ান।';
        icon = '💙';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal';
        gradient = 'linear-gradient(135deg, #34d399 0%, #10b981 100%)';
        advice = 'অসাধারণ! আপনার ওজন পারফেক্ট। এভাবেই চালিয়ে যান।';
        icon = '💚';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        gradient = 'linear-gradient(135deg, #fb923c 0%, #f59e0b 100%)';
        advice = 'আপনার ওজন একটু বেশি। ব্যায়াম করুন এবং খাবার নিয়ন্ত্রণ করুন।';
        icon = '🧡';
    } else {
        category = 'Obese';
        gradient = 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)';
        advice = 'আপনার ওজন অনেক বেশি। ডাক্তারের পরামর্শ নিন।';
        icon = '❤️';
    }

    const resultHTML = `
        <div style="background: ${gradient};">
            <div class="bmi-result">
                <div class="bmi-icon">${icon}</div>
                <div class="bmi-score">${bmi.toFixed(1)}</div>
                <div class="bmi-category">${category}</div>
                <div class="divider"></div>
            </div>
            <p class="bmi-advice">${advice}</p>
            
            <div class="bmi-guide">
                <h4 class="guide-title">BMI Range Guide</h4>
                <div class="guide-item">
                    <span>💙 Underweight</span>
                    <span>&lt; 18.5</span>
                </div>
                <div class="guide-item">
                    <span>💚 Normal</span>
                    <span>18.5 - 24.9</span>
                </div>
                <div class="guide-item">
                    <span>🧡 Overweight</span>
                    <span>25 - 29.9</span>
                </div>
                <div class="guide-item">
                    <span>❤️ Obese</span>
                    <span>≥ 30</span>
                </div>
            </div>
        </div>
    `;

    const resultCard = document.getElementById('bmi-result');
    resultCard.innerHTML = resultHTML;
    resultCard.classList.add('show');
}
// BMI Calculator Function End //

// BMI Reset Function Start //
function resetBMI() {
    document.getElementById('weight').value = '';
    document.getElementById('heightFeet').value = '';
    document.getElementById('heightInches').value = '';
    document.getElementById('bmi-result').classList.remove('show');
}
// BMI Reset Function End //

// Age Calculator Function Start //
function calculateAge() {
    const birthDateInput = document.getElementById('birthDate').value;
    
    if (!birthDateInput) {
        alert('দয়া করে জন্ম তারিখ দিন');
        return;
    }

    const today = new Date();
    const birth = new Date(birthDateInput);

    if (birth > today) {
        alert('ভবিষ্যতের তারিখ দেওয়া যাবে না!');
        return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
    const totalMonths = years * 12 + months;
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    const resultHTML = `
        <div class="age-main-result">
            <h3 class="age-title">📈 আপনার বয়স</h3>
            <div class="age-grid">
                <div class="age-box">
                    <div class="age-number">${years}</div>
                    <div class="age-label">বছর</div>
                </div>
                <div class="age-box">
                    <div class="age-number">${months}</div>
                    <div class="age-label">মাস</div>
                </div>
                <div class="age-box">
                    <div class="age-number">${days}</div>
                    <div class="age-label">দিন</div>
                </div>
            </div>
        </div>

        <div class="age-details">
            <h4 class="details-title">⚡ বিস্তারিত তথ্য</h4>
            <div class="details-grid">
                <div class="detail-item">
                    <span>মোট মাস</span>
                    <span>${totalMonths}</span>
                </div>
                <div class="detail-item">
                    <span>মোট সপ্তাহ</span>
                    <span>${totalWeeks}</span>
                </div>
                <div class="detail-item">
                    <span>মোট দিন</span>
                    <span>${totalDays}</span>
                </div>
                <div class="detail-item">
                    <span>মোট ঘন্টা</span>
                    <span>${totalHours.toLocaleString()}</span>
                </div>
                <div class="detail-item full-width">
                    <span>মোট মিনিট</span>
                    <span>${totalMinutes.toLocaleString()}</span>
                </div>
            </div>
        </div>
    `;

    const resultCard = document.getElementById('age-result');
    resultCard.innerHTML = resultHTML;
    resultCard.classList.add('show');
}
// Age Calculator Function End //

// Age Reset Function Start //
function resetAge() {
    document.getElementById('birthDate').value = '';
    document.getElementById('age-result').classList.remove('show');
}
// Age Reset Function End //

// Set Max Date for Birth Date Input Start //
document.getElementById('birthDate').max = new Date().toISOString().split('T')[0];
// Set Max Date for Birth Date Input End //