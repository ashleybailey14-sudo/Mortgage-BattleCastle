// ==========================================
// QUESTION BANK - Organized by Topic
// ==========================================

const questions = [
    // ==========================================
    // MARKETING
    // ==========================================
    {
        topic: "marketing",
        question: "What is the primary purpose of a CTA (Call to Action) in marketing materials?",
        answers: ["Provide legal disclaimers", "Prompt the audience to take a specific action", "Display the company logo", "List product features"],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "Which metric measures the percentage of leads that become customers?",
        answers: ["Click-through rate", "Bounce rate", "Conversion rate", "Impression rate"],
        correct: 2,
        category: "Marketing Metrics"
    },
    {
        topic: "marketing",
        question: "What does 'SEO' stand for in digital marketing?",
        answers: ["Sales Engagement Optimization", "Search Engine Optimization", "Social Email Outreach", "Systematic Engagement Operation"],
        correct: 1,
        category: "Digital Marketing"
    },
    {
        topic: "marketing",
        question: "Which marketing approach focuses on creating valuable content to attract customers?",
        answers: ["Cold calling", "Inbound marketing", "Direct mail", "Telemarketing"],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "What is the ideal time to follow up with a new lead?",
        answers: ["Within 1 week", "Within 5 minutes", "Within 24 hours", "Within 1 month"],
        correct: 1,
        category: "Lead Management"
    },
    {
        topic: "marketing",
        question: "What is a 'drip campaign' in marketing?",
        answers: [
            "A one-time mass email blast",
            "A series of automated messages sent over time",
            "A social media advertising strategy",
            "A print advertising campaign"
        ],
        correct: 1,
        category: "Digital Marketing"
    },
    {
        topic: "marketing",
        question: "Which social media platform is most effective for B2B mortgage industry networking?",
        answers: ["TikTok", "Snapchat", "LinkedIn", "Pinterest"],
        correct: 2,
        category: "Social Media"
    },
    {
        topic: "marketing",
        question: "What does 'ROI' measure in a marketing campaign?",
        answers: ["Reach of Impressions", "Return on Investment", "Rate of Interaction", "Range of Influence"],
        correct: 1,
        category: "Marketing Metrics"
    },

    // ==========================================
    // PRODUCT KNOWLEDGE
    // ==========================================
    {
        topic: "product",
        question: "What is the maximum loan-to-value (LTV) ratio for a conventional loan?",
        answers: ["80%", "85%", "95%", "97%"],
        correct: 2,
        category: "Loan Basics"
    },
    {
        topic: "product",
        question: "What is the typical adjustment period for a 5/1 ARM?",
        answers: [
            "5 years fixed, then adjusts annually",
            "5 years fixed, then adjusts monthly",
            "Adjusts every 5 years",
            "1 year fixed, then adjusts every 5 years"
        ],
        correct: 0,
        category: "Adjustable Rates"
    },
    {
        topic: "product",
        question: "What type of loan allows for 100% financing with no down payment for eligible borrowers?",
        answers: ["Conventional", "FHA", "VA Loan", "Jumbo"],
        correct: 2,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What is the minimum down payment for an FHA loan?",
        answers: ["0%", "3%", "3.5%", "5%"],
        correct: 2,
        category: "FHA Loans"
    },
    {
        topic: "product",
        question: "What does PMI protect?",
        answers: ["The borrower", "The lender", "The property", "The title company"],
        correct: 1,
        category: "Insurance"
    },
    {
        topic: "product",
        question: "What does PITI stand for?",
        answers: [
            "Principal, Interest, Taxes, Insurance",
            "Payment, Interest, Title, Income",
            "Property, Investment, Tax, Interest",
            "Principal, Income, Title, Insurance"
        ],
        correct: 0,
        category: "Terminology"
    },
    {
        topic: "product",
        question: "What does APR stand for?",
        answers: [
            "Annual Percentage Rate",
            "Applied Principal Rate",
            "Annual Payment Ratio",
            "Adjusted Property Rate"
        ],
        correct: 0,
        category: "Rates & Pricing"
    },
    {
        topic: "product",
        question: "How many months of reserves are typically required for investment properties?",
        answers: ["2 months", "4 months", "6 months", "12 months"],
        correct: 2,
        category: "Investment Property"
    },

    // ==========================================
    // THE BANK
    // ==========================================
    {
        topic: "bank",
        question: "Which document verifies a borrower's income?",
        answers: ["Credit report", "W-2 forms", "Property appraisal", "Title insurance"],
        correct: 1,
        category: "Documentation"
    },
    {
        topic: "bank",
        question: "What does DTI stand for in mortgage lending?",
        answers: ["Direct Tax Income", "Debt-to-Income", "Due Time Interest", "Down Transaction Investment"],
        correct: 1,
        category: "Terminology"
    },
    {
        topic: "bank",
        question: "What is the minimum credit score typically required for an FHA loan?",
        answers: ["500", "580", "620", "680"],
        correct: 1,
        category: "FHA Loans"
    },
    {
        topic: "bank",
        question: "Which form is used to disclose loan costs to borrowers?",
        answers: ["Form 1003", "Loan Estimate", "HUD-1", "Rate Sheet"],
        correct: 1,
        category: "Compliance"
    },
    {
        topic: "bank",
        question: "What is the maximum debt-to-income ratio typically allowed for conventional loans?",
        answers: ["36%", "43%", "45%", "50%"],
        correct: 1,
        category: "Underwriting"
    },
    {
        topic: "bank",
        question: "How long must tax returns typically be provided for self-employed borrowers?",
        answers: ["1 year", "2 years", "3 years", "5 years"],
        correct: 1,
        category: "Documentation"
    },
    {
        topic: "bank",
        question: "What is an escrow account used for?",
        answers: [
            "Storing down payment",
            "Paying property taxes and insurance",
            "Holding earnest money",
            "Managing closing costs"
        ],
        correct: 1,
        category: "Escrow"
    },
    {
        topic: "bank",
        question: "Which government agency backs FHA loans?",
        answers: ["Federal Reserve", "HUD", "Fannie Mae", "Freddie Mac"],
        correct: 1,
        category: "Compliance"
    },

    // ==========================================
    // CURRENT EVENTS
    // ==========================================
    {
        topic: "events",
        question: "What impact do rising interest rates typically have on home buying demand?",
        answers: ["Increases demand", "Decreases demand", "No impact", "Only affects commercial real estate"],
        correct: 1,
        category: "Market Trends"
    },
    {
        topic: "events",
        question: "Which federal body sets the benchmark interest rate that influences mortgage rates?",
        answers: ["The Treasury Department", "The Federal Reserve", "The FDIC", "The SEC"],
        correct: 1,
        category: "Interest Rates"
    },
    {
        topic: "events",
        question: "What is a 'rate lock' and why is it important in a volatile market?",
        answers: [
            "It guarantees the loan will be approved",
            "It freezes the interest rate for a set period during processing",
            "It locks the borrower into a specific lender",
            "It prevents the property from being sold to someone else"
        ],
        correct: 1,
        category: "Market Trends"
    },
    {
        topic: "events",
        question: "How many days does a standard rate lock last?",
        answers: ["15 days", "30 days", "45 days", "60 days"],
        correct: 2,
        category: "Rates & Pricing"
    },
    {
        topic: "events",
        question: "What is a FICO score range?",
        answers: ["0-850", "300-850", "350-800", "100-1000"],
        correct: 1,
        category: "Credit"
    },
    {
        topic: "events",
        question: "How long does a foreclosure typically remain on a credit report?",
        answers: ["3 years", "5 years", "7 years", "10 years"],
        correct: 2,
        category: "Credit"
    },
    {
        topic: "events",
        question: "What is the purpose of a home appraisal?",
        answers: [
            "Verify the borrower's income",
            "Determine the market value of the property",
            "Check the borrower's credit",
            "Calculate property taxes"
        ],
        correct: 1,
        category: "Appraisal"
    },
    {
        topic: "events",
        question: "What does 'housing inventory' refer to in real estate markets?",
        answers: [
            "The furniture inside a home",
            "The number of homes available for sale",
            "The appliances included in a sale",
            "The building materials in a home"
        ],
        correct: 1,
        category: "Market Trends"
    }
];

// Export for use in game.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questions;
}
