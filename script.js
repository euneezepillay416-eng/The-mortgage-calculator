/* Took this from google, just to see how it works, I dont know */


document.getElementById('mortgage-form').addEventListener('submit', function(e) {
  e.preventDefault();

  // 1. Get Values
  const P = parseFloat(document.getElementById('amount').value);
  const annualRate = parseFloat(document.getElementById('rate').value);
  const years = parseFloat(document.getElementById('term').value);
  const type = document.querySelector('input[name="type"]:checked').value;

  // 2. Prepare Variables
  const r = annualRate / 100 / 12; // Monthly rate
  const n = years * 12;            // Total payments
  
  let monthlyPayment = 0;

  // 3. Calculate based on type
  if (type === 'repayment') {
    // Standard Repayment Formula
    const x = Math.pow(1 + r, n);
    monthlyPayment = P * (r * x) / (x - 1);
  } else {
    // Interest Only Formula
    monthlyPayment = P * r;
  }

  const totalPayment = monthlyPayment * n;

  // 4. Display Results
  const formatter = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
  
  document.getElementById('monthly-result').innerText = formatter.format(monthlyPayment);
  document.getElementById('total-result').innerText = formatter.format(totalPayment);
});