document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('emi-form');
    const resultContainer = document.getElementById('result-container');
    const emiResult = document.getElementById('emi-result');
    const totalInterestElement = document.getElementById('total-interest');
    const totalPaymentElement = document.getElementById('total-payment');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get values
        const principal = parseFloat(document.getElementById('principal').value);
        const annualRate = parseFloat(document.getElementById('rate').value);
        const tenureMonths = parseInt(document.getElementById('tenure').value);

        if (isNaN(principal) || isNaN(annualRate) || isNaN(tenureMonths) || principal <= 0 || annualRate <= 0 || tenureMonths <= 0) {
            alert('Please enter valid positive numbers for all fields.');
            return;
        }

        // Calculate EMI
        // Formula: EMI = P * R * (1 + R)^N / ((1 + R)^N - 1)
        // R = Interest rate per month
        const monthlyRate = (annualRate / 12) / 100;
        
        // Handling the edge case where interest rate is 0 (though we prevent it above, it's good practice)
        let emi;
        if (monthlyRate === 0) {
            emi = principal / tenureMonths;
        } else {
            emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
        }
        
        const totalPayment = emi * tenureMonths;
        const totalInterest = totalPayment - principal;

        // Format currency
        const formatCurrency = (amount) => {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(amount);
        };

        // Display results
        emiResult.textContent = formatCurrency(emi);
        totalInterestElement.textContent = formatCurrency(totalInterest);
        totalPaymentElement.textContent = formatCurrency(totalPayment);

        // Show result container
        resultContainer.classList.remove('hidden');
    });

    form.addEventListener('reset', () => {
        resultContainer.classList.add('hidden');
    });
});
