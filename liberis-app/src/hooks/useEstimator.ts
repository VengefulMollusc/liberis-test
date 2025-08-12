import {useState} from 'react';
import {estimateFunding, FundingEstimate} from '../utils/EstimateFunding';
import {Currency} from '../types/types';

export interface UseEstimatorInputs {
    email: string;
    currency: Currency | null;
    revenues: number[];
}

export interface UseEstimatorOutputs {
    handleEstimate: (inputs: UseEstimatorInputs) => void;
    fundingEstimate: FundingEstimate | null;
    error: string | null;
}

function useEstimator(): UseEstimatorOutputs {
    const [fundingEstimate, setFundingEstimate] = useState<FundingEstimate | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleEstimate = (inputs: UseEstimatorInputs) => {
        try {
            if (!inputs.email || !inputs.currency || inputs.revenues.length < 3) {
                throw new Error('Please provide all required fields.');
            }

            const result: FundingEstimate = estimateFunding(inputs.revenues[0], inputs.revenues[1], inputs.revenues[2]);
            setFundingEstimate(result);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
            setFundingEstimate(null);
        }
    };

    return { handleEstimate, fundingEstimate, error };
}

export default useEstimator;