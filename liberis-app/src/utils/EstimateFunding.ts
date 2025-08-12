export interface FundingEstimate {
    fundingAmount: number;
    repaymentAmount: number;
}

export function estimateFunding(rev1: number, rev2: number, rev3: number): FundingEstimate {
    const averageRevenue = (rev1 + rev2 + rev3) / 3;
    const fundingAmount = averageRevenue * 0.35;
    const repaymentAmount = fundingAmount * 1.2; // 20% interest
    return {
        fundingAmount: Math.round(fundingAmount * 100) / 100,
        repaymentAmount: Math.round(repaymentAmount * 100) / 100
    };
}