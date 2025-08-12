import { estimateFunding, FundingEstimate } from "./EstimateFunding";

// test cases for estimateFunding function
describe("estimateFunding", () => {
    // test with 1000, 1000, 1000
    it("should return correct funding and repayment amounts for equal revenues", () => {
        const result: FundingEstimate = estimateFunding(1000, 1000, 1000);
        expect(result.fundingAmount).toBe(350);
        expect(result.repaymentAmount).toBe(420);
    });
});

