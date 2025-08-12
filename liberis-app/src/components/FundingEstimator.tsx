import React, { useState } from 'react';
import './FundingEstimator.css';
import { Currency } from '../types/types';
import useEstimator from '../hooks/useEstimator';

function FundingEstimator() {
    const { handleEstimate, fundingEstimate, error } = useEstimator();
    const [currency, setCurrency] = useState<Currency | null>(null);

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();

        const email = event.currentTarget.querySelector('.email-input') as HTMLInputElement;
        const currency = event.currentTarget.querySelector('.currency-dropdown') as HTMLSelectElement;
        const revenueInputs = event.currentTarget.querySelectorAll('.revenue-input') as NodeListOf<HTMLInputElement>;

        const revenues = Array.from(revenueInputs).map(input => parseFloat(input.value) || 0);

        handleEstimate({
            email: email.value,
            currency: currency.value as Currency,
            revenues: revenues
        });
    };

    const handleCurrencyChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedCurrency = event.target.value as Currency;
        setCurrency(selectedCurrency);
    };

    return (
        <div className='wrapper'>
            <h1>Funding Estimator</h1>
            <form className='estimator-form' onSubmit={handleSubmit}>
                <input type="email" placeholder="Enter your email" className="email-input" />
                <select className="currency-dropdown" defaultValue="" onChange={handleCurrencyChange}>
                    <option value="" disabled>Select currency</option>
                    {Object.values(Currency).map((currency) => (
                        <option key={currency} value={currency}>
                            {currency}
                        </option>
                    ))}
                </select>
                <div className="revenue-inputs">
                    <input type="number" placeholder="Revenue Month 1" className="revenue-input" />
                    <input type="number" placeholder="Revenue Month 2" className="revenue-input" />
                    <input type="number" placeholder="Revenue Month 3" className="revenue-input" />
                </div>
                <button type="submit" className="submit-button">Estimate Funding</button>
            </form>
            {fundingEstimate && (
                <div className="result">
                    <h2>Funding Estimate</h2>
                    <p>Funding Amount: {fundingEstimate.fundingAmount} {currency}</p>
                    <p>Repayment Amount: {fundingEstimate.repaymentAmount} {currency}</p>
                </div>
            )}
            {error && (
                <div className="error-message">
                    <p>Error: {error}</p>
                </div>
            )}
        </div>
    );
}

export default FundingEstimator;