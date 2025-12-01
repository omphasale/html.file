// Marathi-commented functionality for Age Calculator

// Helper: format date to yyyy-mm-dd
function toInputDateString(d){
  const y=d.getFullYear();
  const m=String(d.getMonth()+1).padStart(2,'0');
  const day=String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}

const dobInput = document.getElementById('dob');
const asOfInput = document.getElementById('asOf');
const calcBtn = document.getElementById('calcBtn');
const clearBtn = document.getElementById('clearBtn');
const todayLabel = document.getElementById('todayLabel');
const resultCard = document.getElementById('result');
const yearsP = document.getElementById('years');
const monthsP = document.getElementById('months');
const daysP = document.getElementById('days');
const totalDaysP = document.getElementById('totalDays');
const errorDiv = document.getElementById('error');

// Initialize today's date label
const today = new Date();
todayLabel.textContent = toInputDateString(today);
// Set asOf default to today for convenience
asOfInput.value = toInputDateString(today);

function showError(msg){
  errorDiv.style.display = 'block';
  errorDiv.textContent = msg;
  resultCard.style.display = 'none';
}

function clearError(){
  errorDiv.style.display = 'none';
  errorDiv.textContent = '';
}

function calculateAge(dobStr, asOfStr){
  const dob = new Date(dobStr + 'T00:00:00');
  const asOf = new Date(asOfStr + 'T00:00:00');

  if (isNaN(dob)) return {error:'कृपया वैध जन्मतारीख निवडा.'};
  if (isNaN(asOf)) return {error:'कृपया वैध "ज्यावेळी मोजायचं" तारीख निवडा.'};
  if (dob > asOf) return {error:'जन्मतारीख भविष्यात आहे — ती दुरुस्त करा.'};

  // Years, months, days calculation
  let y = asOf.getFullYear() - dob.getFullYear();
  let m = asOf.getMonth() - dob.getMonth();
  let d = asOf.getDate() - dob.getDate();

  if (d < 0){
    // borrow days from previous month
    const prevMonthLastDay = new Date(asOf.getFullYear(), asOf.getMonth(), 0).getDate();
    d += prevMonthLastDay;
    m -= 1;
  }
  if (m < 0){
    m += 12;
    y -= 1;
  }

  // total days difference (floor)
  const msPerDay = 1000 * 60 * 60 * 24;
  const totalDays = Math.floor((asOf - dob) / msPerDay);

  return {years: y, months: m, days: d, totalDays};
}

calcBtn.addEventListener('click', function(){
  clearError();
  const dobVal = dobInput.value;
  const asOfVal = asOfInput.value || toInputDateString(new Date());
  const res = calculateAge(dobVal, asOfVal);

  if (res.error){
    showError(res.error);
    return;
  }

  yearsP.textContent = res.years + ' वर्ष';
  monthsP.textContent = res.months + ' महिने';
  daysP.textContent = res.days + ' दिवस';
  totalDaysP.textContent = 'एकूण ' + res.totalDays + ' दिवस';
  resultCard.style.display = 'flex';
});

clearBtn.addEventListener('click', function(){
  dobInput.value = '';
  asOfInput.value = toInputDateString(new Date());
  clearError();
  resultCard.style.display = 'none';
});

// Enter key triggers calculate
[dobInput, asOfInput].forEach(inp => {
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calcBtn.click();
  });
});
