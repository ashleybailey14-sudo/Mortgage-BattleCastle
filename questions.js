// ==========================================
// QUESTION BANK - Organized by Topic
// ==========================================

const questions = [
    // ==========================================
    // MARKETING (40 questions)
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
    {
        topic: "marketing",
        question: "What is the marketing rule of 7?",
        answers: [
            "Respond within 7 minutes",
            "A prospect needs to see your message 7 times before taking action",
            "Call 7 leads per day",
            "Send emails at 7 AM"
        ],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "What does 'CRM' stand for?",
        answers: ["Client Revenue Management", "Customer Relationship Management", "Credit Risk Monitoring", "Call Response Metrics"],
        correct: 1,
        category: "Technology"
    },
    {
        topic: "marketing",
        question: "Which email subject line typically generates the highest open rates?",
        answers: ["Generic company updates", "Personalized with recipient's name", "All caps with exclamation marks", "Very long detailed descriptions"],
        correct: 1,
        category: "Email Marketing"
    },
    {
        topic: "marketing",
        question: "What is A/B testing in marketing?",
        answers: [
            "Testing two different audiences",
            "Comparing two versions of content to see which performs better",
            "Grading lead quality from A to B",
            "Testing ads on two different platforms"
        ],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "What is the best day to send marketing emails for highest engagement?",
        answers: ["Monday", "Tuesday or Wednesday", "Friday", "Sunday"],
        correct: 1,
        category: "Email Marketing"
    },
    {
        topic: "marketing",
        question: "What is 'lead nurturing'?",
        answers: [
            "Buying leads from vendors",
            "Building relationships with prospects over time",
            "Ignoring cold leads",
            "Only contacting hot leads"
        ],
        correct: 1,
        category: "Lead Management"
    },
    {
        topic: "marketing",
        question: "What does 'CTR' measure?",
        answers: ["Customer Total Revenue", "Click-Through Rate", "Cost To Reach", "Client Trust Rating"],
        correct: 1,
        category: "Marketing Metrics"
    },
    {
        topic: "marketing",
        question: "Which type of content typically generates the most engagement on social media?",
        answers: ["Text-only posts", "Video content", "Long articles", "Company announcements"],
        correct: 1,
        category: "Social Media"
    },
    {
        topic: "marketing",
        question: "What is remarketing/retargeting?",
        answers: [
            "Marketing to new prospects",
            "Showing ads to people who previously visited your website",
            "Changing your target market",
            "Updating old marketing materials"
        ],
        correct: 1,
        category: "Digital Marketing"
    },
    {
        topic: "marketing",
        question: "What percentage of consumers read online reviews before making a decision?",
        answers: ["About 25%", "About 50%", "About 75%", "Over 90%"],
        correct: 3,
        category: "Consumer Behavior"
    },
    {
        topic: "marketing",
        question: "What is a 'landing page'?",
        answers: [
            "Your homepage",
            "A standalone page designed for a specific marketing campaign",
            "A contact form",
            "Your about us page"
        ],
        correct: 1,
        category: "Digital Marketing"
    },
    {
        topic: "marketing",
        question: "What does 'PPC' stand for in digital advertising?",
        answers: ["Pre-Paid Campaign", "Pay-Per-Click", "Promotional Product Cost", "Public Perception Campaign"],
        correct: 1,
        category: "Digital Marketing"
    },
    {
        topic: "marketing",
        question: "What is the primary goal of content marketing?",
        answers: [
            "Direct product sales",
            "Providing value and building trust with prospects",
            "Getting as many clicks as possible",
            "Increasing ad spend"
        ],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "Which metric indicates how many people saw your content?",
        answers: ["Engagement", "Impressions", "Conversions", "Clicks"],
        correct: 1,
        category: "Marketing Metrics"
    },
    {
        topic: "marketing",
        question: "What is 'brand awareness'?",
        answers: [
            "How many customers you have",
            "How recognizable your brand is to consumers",
            "Your marketing budget",
            "Your website traffic"
        ],
        correct: 1,
        category: "Branding"
    },
    {
        topic: "marketing",
        question: "What is the ideal length for a marketing email subject line?",
        answers: ["5-10 characters", "20-50 characters", "100+ characters", "Doesn't matter"],
        correct: 1,
        category: "Email Marketing"
    },
    {
        topic: "marketing",
        question: "What does 'organic reach' mean on social media?",
        answers: [
            "Reach from paid ads",
            "Reach without paying for promotion",
            "Reach to environmentally conscious audiences",
            "Total follower count"
        ],
        correct: 1,
        category: "Social Media"
    },
    {
        topic: "marketing",
        question: "What is a 'buyer persona'?",
        answers: [
            "Your company's personality",
            "A semi-fictional representation of your ideal customer",
            "Your sales quota",
            "A type of marketing software"
        ],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "What is 'engagement rate'?",
        answers: [
            "How fast you respond to inquiries",
            "Percentage of audience that interacts with your content",
            "Number of leads per month",
            "Your email open rate"
        ],
        correct: 1,
        category: "Marketing Metrics"
    },
    {
        topic: "marketing",
        question: "What is the purpose of a marketing funnel?",
        answers: [
            "To track expenses",
            "To visualize the customer journey from awareness to purchase",
            "To organize your marketing team",
            "To schedule social posts"
        ],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "What does 'viral marketing' mean?",
        answers: [
            "Marketing during flu season",
            "Content that spreads rapidly through sharing",
            "Email marketing campaigns",
            "Aggressive sales tactics"
        ],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "What is 'influencer marketing'?",
        answers: [
            "Marketing to executives",
            "Partnering with individuals who have large followings to promote products",
            "Traditional celebrity endorsements only",
            "Internal employee advocacy"
        ],
        correct: 1,
        category: "Social Media"
    },
    {
        topic: "marketing",
        question: "What is the average email open rate in the mortgage industry?",
        answers: ["5-10%", "15-25%", "40-50%", "60-70%"],
        correct: 1,
        category: "Email Marketing"
    },
    {
        topic: "marketing",
        question: "What does 'bounce rate' measure on a website?",
        answers: [
            "Emails that don't deliver",
            "Percentage of visitors who leave after viewing only one page",
            "Server uptime",
            "Mobile responsiveness"
        ],
        correct: 1,
        category: "Website Metrics"
    },
    {
        topic: "marketing",
        question: "What is 'call tracking' used for?",
        answers: [
            "Recording all phone conversations",
            "Measuring which marketing campaigns generate phone calls",
            "Managing employee schedules",
            "Improving phone quality"
        ],
        correct: 1,
        category: "Marketing Metrics"
    },
    {
        topic: "marketing",
        question: "What is the best practice for mobile-responsive emails?",
        answers: [
            "Use lots of images",
            "Keep subject lines short and content scannable",
            "Include large attachments",
            "Use complex layouts"
        ],
        correct: 1,
        category: "Email Marketing"
    },
    {
        topic: "marketing",
        question: "What does 'TOFU, MOFU, BOFU' refer to in marketing?",
        answers: [
            "Types of social media posts",
            "Top, Middle, Bottom of the sales funnel",
            "Marketing software tiers",
            "Email campaign types"
        ],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "What is 'marketing automation'?",
        answers: [
            "Replacing marketers with robots",
            "Using software to automate repetitive marketing tasks",
            "Automatic price adjustments",
            "Self-posting social media"
        ],
        correct: 1,
        category: "Technology"
    },
    {
        topic: "marketing",
        question: "What is a 'value proposition'?",
        answers: [
            "Your pricing structure",
            "A clear statement of benefits that distinguishes you from competitors",
            "Your company mission statement",
            "A discount offer"
        ],
        correct: 1,
        category: "Marketing Strategy"
    },
    {
        topic: "marketing",
        question: "What is 'local SEO'?",
        answers: [
            "SEO for small businesses only",
            "Optimizing your online presence for local search results",
            "Marketing to neighbors",
            "Regional advertising campaigns"
        ],
        correct: 1,
        category: "Digital Marketing"
    },
    {
        topic: "marketing",
        question: "What is the purpose of Google My Business for mortgage professionals?",
        answers: [
            "To sell products online",
            "To appear in local search results and Google Maps",
            "To run paid ads",
            "To host your website"
        ],
        correct: 1,
        category: "Local Marketing"
    },
    {
        topic: "marketing",
        question: "What does 'CPL' stand for in marketing?",
        answers: ["Cost Per Lead", "Clicks Per Link", "Customer Payment Level", "Campaign Performance Log"],
        correct: 0,
        category: "Marketing Metrics"
    },

    // ==========================================
    // PRODUCT KNOWLEDGE (40 questions)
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
    {
        topic: "product",
        question: "What is a jumbo loan?",
        answers: [
            "A loan with a very long term",
            "A loan that exceeds conforming loan limits",
            "A loan for commercial properties",
            "A loan with a very high interest rate"
        ],
        correct: 1,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What does LTV stand for?",
        answers: ["Loan-to-Value", "Long-Term Value", "Lender Total Value", "Liability Transfer Value"],
        correct: 0,
        category: "Terminology"
    },
    {
        topic: "product",
        question: "What is the conforming loan limit for 2025 in most areas?",
        answers: ["$548,250", "$647,200", "$766,550", "$822,375"],
        correct: 2,
        category: "Loan Limits"
    },
    {
        topic: "product",
        question: "What is a rate and term refinance?",
        answers: [
            "Refinancing to get cash out",
            "Refinancing to change the interest rate or loan term",
            "Refinancing with a different lender",
            "Refinancing an investment property"
        ],
        correct: 1,
        category: "Refinancing"
    },
    {
        topic: "product",
        question: "What is a cash-out refinance?",
        answers: [
            "Paying off your mortgage in cash",
            "Refinancing and taking equity out as cash",
            "Refinancing with no closing costs",
            "Converting to an adjustable rate"
        ],
        correct: 1,
        category: "Refinancing"
    },
    {
        topic: "product",
        question: "What does USDA stand for in USDA loans?",
        answers: [
            "United States Development Agency",
            "Universal Standard Down-payment Assistance",
            "United States Department of Agriculture",
            "Urban Suburban Development Association"
        ],
        correct: 2,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What is the primary benefit of an FHA 203(k) loan?",
        answers: [
            "Lower interest rates",
            "Financing both purchase and renovation costs",
            "No down payment required",
            "Faster closing times"
        ],
        correct: 1,
        category: "FHA Loans"
    },
    {
        topic: "product",
        question: "What is an interest-only loan?",
        answers: [
            "A loan with no principal payments for a set period",
            "A loan with 0% interest",
            "A short-term loan",
            "A loan for investors only"
        ],
        correct: 0,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What does the term 'points' refer to in mortgage lending?",
        answers: [
            "Credit score points",
            "Fees paid to reduce the interest rate",
            "Percentage of down payment",
            "Loan officer commission"
        ],
        correct: 1,
        category: "Rates & Pricing"
    },
    {
        topic: "product",
        question: "How much is one mortgage point as a percentage of the loan amount?",
        answers: ["0.5%", "1%", "2%", "5%"],
        correct: 1,
        category: "Rates & Pricing"
    },
    {
        topic: "product",
        question: "What is a biweekly mortgage payment plan?",
        answers: [
            "Paying twice the normal amount",
            "Making half payments every two weeks",
            "Paying every other month",
            "Making two payments per month"
        ],
        correct: 1,
        category: "Payment Options"
    },
    {
        topic: "product",
        question: "What is the benefit of making biweekly payments?",
        answers: [
            "Lower interest rate",
            "Pay off the loan faster and save on interest",
            "Skip a payment each year",
            "Avoid PMI"
        ],
        correct: 1,
        category: "Payment Options"
    },
    {
        topic: "product",
        question: "What is a balloon payment mortgage?",
        answers: [
            "A loan with increasing payments",
            "A loan with a large final payment at the end of the term",
            "A loan with no down payment",
            "A loan that inflates with time"
        ],
        correct: 1,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What does 'amortization' mean?",
        answers: [
            "The process of paying off debt through regular payments",
            "Calculating interest rates",
            "Property value appreciation",
            "Refinancing a loan"
        ],
        correct: 0,
        category: "Terminology"
    },
    {
        topic: "product",
        question: "What is a reverse mortgage?",
        answers: [
            "Paying off a mortgage backwards",
            "A loan for seniors that converts home equity into cash",
            "Refinancing with worse terms",
            "A loan with negative amortization"
        ],
        correct: 1,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What is the minimum age to qualify for a reverse mortgage?",
        answers: ["55", "60", "62", "65"],
        correct: 2,
        category: "Reverse Mortgages"
    },
    {
        topic: "product",
        question: "What does 'streamline refinance' mean for FHA loans?",
        answers: [
            "Faster processing with less documentation",
            "Online-only application",
            "Refinancing with cash out",
            "Converting to a conventional loan"
        ],
        correct: 0,
        category: "Refinancing"
    },
    {
        topic: "product",
        question: "What is the VA funding fee?",
        answers: [
            "A fee for appraisals",
            "A one-time fee charged by the VA to help offset costs",
            "The VA loan interest rate",
            "A fee for closing documents"
        ],
        correct: 1,
        category: "VA Loans"
    },
    {
        topic: "product",
        question: "Can veterans use their VA loan benefits more than once?",
        answers: [
            "No, only once in a lifetime",
            "Yes, benefits can be restored and reused",
            "Only if they never used it before",
            "Only for refinancing"
        ],
        correct: 1,
        category: "VA Loans"
    },
    {
        topic: "product",
        question: "What is the main difference between fixed-rate and adjustable-rate mortgages?",
        answers: [
            "Down payment requirements",
            "Interest rate stability vs. potential changes",
            "Loan term length",
            "Closing costs"
        ],
        correct: 1,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What does 'escrow waiver' mean?",
        answers: [
            "Skipping closing",
            "Opting out of having the lender collect taxes and insurance",
            "No earnest money required",
            "Waiving the appraisal"
        ],
        correct: 1,
        category: "Escrow"
    },
    {
        topic: "product",
        question: "What is lender-paid mortgage insurance (LPMI)?",
        answers: [
            "Free mortgage insurance",
            "The lender pays PMI in exchange for a higher interest rate",
            "PMI paid at closing",
            "No insurance required"
        ],
        correct: 1,
        category: "Insurance"
    },
    {
        topic: "product",
        question: "At what LTV can PMI typically be removed on a conventional loan?",
        answers: ["90%", "85%", "80%", "75%"],
        correct: 2,
        category: "Insurance"
    },
    {
        topic: "product",
        question: "What is a piggyback loan?",
        answers: [
            "A second mortgage taken at the same time as the first",
            "Refinancing an existing loan",
            "A loan for a second home",
            "Co-borrowing with a family member"
        ],
        correct: 0,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What is the most common piggyback loan structure?",
        answers: ["90-10", "80-10-10", "70-20-10", "80-20"],
        correct: 1,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What is a rate lock float down?",
        answers: [
            "Letting your rate expire",
            "Ability to lower your locked rate if rates drop before closing",
            "Extending your rate lock period",
            "Canceling your application"
        ],
        correct: 1,
        category: "Rates & Pricing"
    },
    {
        topic: "product",
        question: "What is the difference between APR and interest rate?",
        answers: [
            "They are the same thing",
            "APR includes the interest rate plus other loan costs",
            "APR is always lower",
            "Interest rate includes fees, APR doesn't"
        ],
        correct: 1,
        category: "Rates & Pricing"
    },
    {
        topic: "product",
        question: "What is assumable mortgage?",
        answers: [
            "A loan you can guess the rate on",
            "A loan that can be transferred to a new buyer",
            "A loan requiring assumptions",
            "An estimated mortgage payment"
        ],
        correct: 1,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "Which loan types are typically assumable?",
        answers: ["Conventional only", "FHA and VA", "Jumbo loans", "All loan types"],
        correct: 1,
        category: "Loan Types"
    },
    {
        topic: "product",
        question: "What is a no-closing-cost refinance?",
        answers: [
            "A free refinance",
            "Closing costs rolled into the loan or offset by higher rate",
            "A refinance with no fees at all",
            "Only for government loans"
        ],
        correct: 1,
        category: "Refinancing"
    },
    {
        topic: "product",
        question: "What is the purpose of an impound/escrow account?",
        answers: [
            "To hold earnest money",
            "To pay property taxes and insurance on behalf of the borrower",
            "To save for home repairs",
            "To hold the down payment"
        ],
        correct: 1,
        category: "Escrow"
    },
    {
        topic: "product",
        question: "What is a construction-to-permanent loan?",
        answers: [
            "A loan for buying land",
            "One loan that covers both building and permanent financing",
            "A loan only for contractors",
            "A short-term bridge loan"
        ],
        correct: 1,
        category: "Loan Types"
    },

    // ==========================================
    // THE BANK (40 questions)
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
    {
        topic: "bank",
        question: "What is the Uniform Residential Loan Application also known as?",
        answers: ["Form 1003", "Form 1040", "HUD-1", "Closing Disclosure"],
        correct: 0,
        category: "Documentation"
    },
    {
        topic: "bank",
        question: "What does AUS stand for in mortgage underwriting?",
        answers: [
            "Automated Underwriting System",
            "Annual Usage Statement",
            "Approved Underwriter Service",
            "Asset Utilization Standard"
        ],
        correct: 0,
        category: "Underwriting"
    },
    {
        topic: "bank",
        question: "What are Fannie Mae and Freddie Mac?",
        answers: [
            "Government agencies",
            "Government-sponsored enterprises that buy mortgages",
            "Mortgage insurance companies",
            "Credit bureaus"
        ],
        correct: 1,
        category: "Secondary Market"
    },
    {
        topic: "bank",
        question: "How many days before closing must the Closing Disclosure be provided?",
        answers: ["1 business day", "3 business days", "5 business days", "7 business days"],
        correct: 1,
        category: "Compliance"
    },
    {
        topic: "bank",
        question: "What is the purpose of a title search?",
        answers: [
            "To value the property",
            "To verify ownership and identify liens or claims",
            "To inspect the property",
            "To verify income"
        ],
        correct: 1,
        category: "Title & Closing"
    },
    {
        topic: "bank",
        question: "What does TRID stand for?",
        answers: [
            "Truth in Real Estate Disclosure",
            "TILA-RESPA Integrated Disclosure",
            "Title Recording and Insurance Document",
            "Transaction Review and Investigation Data"
        ],
        correct: 1,
        category: "Compliance"
    },
    {
        topic: "bank",
        question: "What are the three major credit bureaus?",
        answers: [
            "Experian, Equifax, TransUnion",
            "Fannie Mae, Freddie Mac, FHA",
            "Wells Fargo, Chase, Bank of America",
            "FICO, Vantage, Beacon"
        ],
        correct: 0,
        category: "Credit"
    },
    {
        topic: "bank",
        question: "What is a Loan Estimate (LE)?",
        answers: [
            "An appraisal estimate",
            "A disclosure of estimated loan terms and costs",
            "A credit score estimate",
            "An employment verification"
        ],
        correct: 1,
        category: "Compliance"
    },
    {
        topic: "bank",
        question: "What does VOE stand for?",
        answers: [
            "Verification of Employment",
            "Value of Equity",
            "Vendor Ownership Evidence",
            "Voluntary Escrow Election"
        ],
        correct: 0,
        category: "Documentation"
    },
    {
        topic: "bank",
        question: "What is a gift letter?",
        answers: [
            "A letter from the seller",
            "Documentation that down payment funds are a gift, not a loan",
            "A closing congratulations letter",
            "A welcome letter from the lender"
        ],
        correct: 1,
        category: "Documentation"
    },
    {
        topic: "bank",
        question: "How many months of bank statements are typically required?",
        answers: ["1 month", "2 months", "3 months", "6 months"],
        correct: 1,
        category: "Documentation"
    },
    {
        topic: "bank",
        question: "What is a 'clear to close' status?",
        answers: [
            "The property passed inspection",
            "The loan is approved and ready for closing",
            "The appraisal is complete",
            "The rate lock expired"
        ],
        correct: 1,
        category: "Processing"
    },
    {
        topic: "bank",
        question: "What does LPA stand for?",
        answers: [
            "Loan Protection Agreement",
            "Loan Product Advisor (Freddie Mac's AUS)",
            "Lender Payment Assistance",
            "Legal Property Assessment"
        ],
        correct: 1,
        category: "Underwriting"
    },
    {
        topic: "bank",
        question: "What does DU stand for?",
        answers: [
            "Document Upload",
            "Desktop Underwriter (Fannie Mae's AUS)",
            "Direct Underwriting",
            "Debt Utilization"
        ],
        correct: 1,
        category: "Underwriting"
    },
    {
        topic: "bank",
        question: "What is 'seasoning' in mortgage lending?",
        answers: [
            "Age of credit accounts",
            "Length of time funds have been in accounts or since a credit event",
            "Property age",
            "Loan officer experience"
        ],
        correct: 1,
        category: "Underwriting"
    },
    {
        topic: "bank",
        question: "What is a pre-approval vs. pre-qualification?",
        answers: [
            "They are the same thing",
            "Pre-approval is more thorough with documentation verified",
            "Pre-qualification is stronger",
            "Pre-approval doesn't require credit check"
        ],
        correct: 1,
        category: "Loan Process"
    },
    {
        topic: "bank",
        question: "What is earnest money?",
        answers: [
            "The down payment",
            "A deposit showing good faith commitment to purchase",
            "Closing costs",
            "The appraisal fee"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "bank",
        question: "What does LOX stand for in underwriting conditions?",
        answers: [
            "Letter of Explanation",
            "Loan Officer eXperience",
            "List of eXceptions",
            "Legal Ownership eXamination"
        ],
        correct: 0,
        category: "Underwriting"
    },
    {
        topic: "bank",
        question: "What is a subordination agreement?",
        answers: [
            "A document establishing lien priority",
            "An employment contract",
            "A property purchase agreement",
            "A credit dispute form"
        ],
        correct: 0,
        category: "Legal Documents"
    },
    {
        topic: "bank",
        question: "What does 'reserves' mean in lending?",
        answers: [
            "Money set aside by the lender",
            "Cash assets remaining after closing",
            "Required down payment",
            "Escrow account balance"
        ],
        correct: 1,
        category: "Underwriting"
    },
    {
        topic: "bank",
        question: "What is a rapid rescore?",
        answers: [
            "Quick loan approval",
            "Fast update of credit report after correcting errors",
            "Expedited closing",
            "Same-day appraisal"
        ],
        correct: 1,
        category: "Credit"
    },
    {
        topic: "bank",
        question: "What is the purpose of title insurance?",
        answers: [
            "To insure the property value",
            "To protect against title defects and ownership claims",
            "To insure the loan amount",
            "To cover closing costs"
        ],
        correct: 1,
        category: "Title & Closing"
    },
    {
        topic: "bank",
        question: "What is an appraisal contingency?",
        answers: [
            "Backup appraiser requirement",
            "Contract clause allowing buyer to back out if property doesn't appraise",
            "Appraisal discount",
            "Second appraisal requirement"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "bank",
        question: "What does 'conditions prior to docs' mean?",
        answers: [
            "Inspection requirements",
            "Items that must be satisfied before closing documents are prepared",
            "Property repairs needed",
            "Rate lock requirements"
        ],
        correct: 1,
        category: "Processing"
    },
    {
        topic: "bank",
        question: "What is a wet vs. dry closing?",
        answers: [
            "Rainy day vs. sunny day closing",
            "Whether funds are disbursed at closing or after recording",
            "Electronic vs. paper closing",
            "Attorney present vs. not present"
        ],
        correct: 1,
        category: "Title & Closing"
    },
    {
        topic: "bank",
        question: "What is the difference between front-end and back-end DTI?",
        answers: [
            "Monthly vs. annual calculations",
            "Housing payment only vs. all debt payments",
            "Before taxes vs. after taxes",
            "Conventional vs. FHA calculation"
        ],
        correct: 1,
        category: "Underwriting"
    },
    {
        topic: "bank",
        question: "What does 'good funds' mean at closing?",
        answers: [
            "Money from a reputable source",
            "Certified or wired funds that are immediately available",
            "Borrowed funds",
            "Cash payment"
        ],
        correct: 1,
        category: "Title & Closing"
    },
    {
        topic: "bank",
        question: "What is the purpose of a quit claim deed?",
        answers: [
            "To appraise the property",
            "To transfer ownership interest without warranties",
            "To refinance the mortgage",
            "To close escrow"
        ],
        correct: 1,
        category: "Legal Documents"
    },
    {
        topic: "bank",
        question: "What is an HOA and why does it matter in lending?",
        answers: [
            "Home Owner Association - affects DTI and property eligibility",
            "Housing Oversight Agency",
            "Home Office Appraisal",
            "High Occupancy Area"
        ],
        correct: 0,
        category: "Property Requirements"
    },
    {
        topic: "bank",
        question: "What does 'in-file credit report' mean?",
        answers: [
            "Credit report the borrower provides",
            "Lender-ordered merged credit report from all three bureaus",
            "Free annual credit report",
            "Soft credit pull"
        ],
        correct: 1,
        category: "Credit"
    },
    {
        topic: "bank",
        question: "What is the purpose of Form 4506-T?",
        answers: [
            "Employment verification",
            "IRS transcript request form to verify income",
            "Credit dispute form",
            "Property tax verification"
        ],
        correct: 1,
        category: "Documentation"
    },
    {
        topic: "bank",
        question: "What does 'stips' mean in mortgage processing?",
        answers: [
            "Staff tips",
            "Stipulations - conditions or additional documentation required",
            "Standard instructions for processing",
            "State-specific requirements"
        ],
        correct: 1,
        category: "Processing"
    },

    // ==========================================
    // CURRENT EVENTS (40 questions)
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
    },
    {
        topic: "events",
        question: "What does a 'seller's market' mean?",
        answers: [
            "Buyers have more negotiating power",
            "Low inventory and high demand favor sellers",
            "Interest rates are falling",
            "New construction is booming"
        ],
        correct: 1,
        category: "Market Trends"
    },
    {
        topic: "events",
        question: "What does a 'buyer's market' mean?",
        answers: [
            "High inventory and low demand favor buyers",
            "Interest rates are rising",
            "Sellers have more power",
            "Cash offers only"
        ],
        correct: 0,
        category: "Market Trends"
    },
    {
        topic: "events",
        question: "What is forbearance?",
        answers: [
            "Foreclosure process",
            "Temporary pause or reduction in mortgage payments",
            "Refinancing option",
            "Property insurance"
        ],
        correct: 1,
        category: "Loss Mitigation"
    },
    {
        topic: "events",
        question: "What is a short sale?",
        answers: [
            "Quick property sale",
            "Selling a property for less than the mortgage balance with lender approval",
            "Selling within 30 days",
            "Cash-only sale"
        ],
        correct: 1,
        category: "Loss Mitigation"
    },
    {
        topic: "events",
        question: "What is the 10-year Treasury yield's relationship to mortgage rates?",
        answers: [
            "No relationship",
            "Mortgage rates typically follow Treasury yield trends",
            "They move in opposite directions",
            "Only affects jumbo loans"
        ],
        correct: 1,
        category: "Interest Rates"
    },
    {
        topic: "events",
        question: "What does MBS stand for?",
        answers: [
            "Mortgage Banking System",
            "Mortgage-Backed Securities",
            "Monthly Bank Statement",
            "Multiple Borrower Scenario"
        ],
        correct: 1,
        category: "Secondary Market"
    },
    {
        topic: "events",
        question: "How does inflation typically affect mortgage rates?",
        answers: [
            "No effect",
            "Higher inflation usually leads to higher rates",
            "Higher inflation lowers rates",
            "Only affects government loans"
        ],
        correct: 1,
        category: "Interest Rates"
    },
    {
        topic: "events",
        question: "What is a recession's typical impact on the housing market?",
        answers: [
            "Always increases home prices",
            "Often decreases demand and can lower prices",
            "No impact on housing",
            "Only affects luxury homes"
        ],
        correct: 1,
        category: "Market Trends"
    },
    {
        topic: "events",
        question: "What does 'days on market' (DOM) measure?",
        answers: [
            "How long the market has existed",
            "How long a property has been listed for sale",
            "Market cycle duration",
            "Average loan processing time"
        ],
        correct: 1,
        category: "Market Trends"
    },
    {
        topic: "events",
        question: "What is 'house flipping'?",
        answers: [
            "Rotating which house you live in",
            "Buying, renovating, and quickly reselling for profit",
            "Converting to a rental property",
            "Foreclosure auction buying"
        ],
        correct: 1,
        category: "Investment"
    },
    {
        topic: "events",
        question: "What is an escalation clause in a purchase offer?",
        answers: [
            "Increasing down payment over time",
            "Automatically increasing offer price to beat competing offers",
            "Raising interest rates",
            "Extending the closing date"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "events",
        question: "What does 'under contract' mean?",
        answers: [
            "Property sold and closed",
            "Offer accepted but not yet closed",
            "Property withdrawn from market",
            "Listing just posted"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "events",
        question: "What is a home warranty?",
        answers: [
            "Guarantee the home won't lose value",
            "Service contract covering repairs of home systems and appliances",
            "Extended mortgage insurance",
            "Builder's construction guarantee"
        ],
        correct: 1,
        category: "Homeownership"
    },
    {
        topic: "events",
        question: "What is the cap rate in real estate investing?",
        answers: [
            "Interest rate ceiling",
            "Capitalization rate - measure of investment return",
            "Maximum loan amount",
            "Property tax cap"
        ],
        correct: 1,
        category: "Investment"
    },
    {
        topic: "events",
        question: "What does 'turnkey property' mean?",
        answers: [
            "Property with a key included",
            "Move-in ready property requiring no work",
            "Rental property with tenants",
            "New construction only"
        ],
        correct: 1,
        category: "Real Estate"
    },
    {
        topic: "events",
        question: "What is a 1031 exchange?",
        answers: [
            "Currency exchange",
            "Tax-deferred exchange of investment properties",
            "Mortgage rate swap",
            "Stock trade"
        ],
        correct: 1,
        category: "Investment"
    },
    {
        topic: "events",
        question: "What does 'as-is' mean in a home sale?",
        answers: [
            "Furniture included",
            "Seller will not make repairs or improvements",
            "Cash offers only",
            "No inspections allowed"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "events",
        question: "What is a comparative market analysis (CMA)?",
        answers: [
            "Credit market report",
            "Report comparing similar properties to determine value",
            "Interest rate comparison",
            "Lender comparison tool"
        ],
        correct: 1,
        category: "Real Estate"
    },
    {
        topic: "events",
        question: "What does 'pending' status mean for a listing?",
        answers: [
            "Just listed",
            "Under contract awaiting closing",
            "Withdrawn from market",
            "Price reduced"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "events",
        question: "What is a dual agency?",
        answers: [
            "Two lenders on one loan",
            "One agent representing both buyer and seller",
            "Two appraisals required",
            "Government and private insurance"
        ],
        correct: 1,
        category: "Real Estate"
    },
    {
        topic: "events",
        question: "What is curb appeal?",
        answers: [
            "Street parking availability",
            "Property's attractiveness from the street",
            "Neighborhood walkability score",
            "Distance to curb"
        ],
        correct: 1,
        category: "Real Estate"
    },
    {
        topic: "events",
        question: "What does 'underwater' or 'upside down' mean for a mortgage?",
        answers: [
            "Flood damage",
            "Owing more than the home is worth",
            "Inverted interest rate",
            "Basement apartment"
        ],
        correct: 1,
        category: "Market Trends"
    },
    {
        topic: "events",
        question: "What is a deed in lieu of foreclosure?",
        answers: [
            "Court order",
            "Voluntarily transferring property to lender to avoid foreclosure",
            "Refinancing option",
            "Title insurance claim"
        ],
        correct: 1,
        category: "Loss Mitigation"
    },
    {
        topic: "events",
        question: "What is equity in real estate?",
        answers: [
            "Equal treatment under law",
            "The difference between property value and mortgage balance",
            "Stock ownership",
            "Fair housing compliance"
        ],
        correct: 1,
        category: "Homeownership"
    },
    {
        topic: "events",
        question: "What is appreciation in real estate?",
        answers: [
            "Being grateful for your home",
            "Increase in property value over time",
            "Property inspection",
            "Appraisal process"
        ],
        correct: 1,
        category: "Market Trends"
    },
    {
        topic: "events",
        question: "What is depreciation for investment property?",
        answers: [
            "Property value decline",
            "Tax deduction for property wear and tear over time",
            "Market downturn",
            "Maintenance costs"
        ],
        correct: 1,
        category: "Investment"
    },
    {
        topic: "events",
        question: "What does REO stand for?",
        answers: [
            "Real Estate Office",
            "Real Estate Owned (bank-owned properties)",
            "Refinancing Equity Option",
            "Residential Escrow Obligation"
        ],
        correct: 1,
        category: "Foreclosures"
    },
    {
        topic: "events",
        question: "What is a home inspection contingency?",
        answers: [
            "Backup inspector requirement",
            "Contract clause allowing buyer to back out based on inspection findings",
            "Inspector certification",
            "Mandatory repairs"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "events",
        question: "What is gazumping (in markets where it occurs)?",
        answers: [
            "Property flipping",
            "Seller accepting a higher offer after already accepting one",
            "Buyer backing out",
            "Appraisal coming in high"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "events",
        question: "What does 'cash to close' mean?",
        answers: [
            "All-cash offer only",
            "Total amount buyer needs to bring to closing",
            "Seller proceeds",
            "Cash reserves required"
        ],
        correct: 1,
        category: "Purchase Process"
    },
    {
        topic: "events",
        question: "What is the primary purpose of a home staging?",
        answers: [
            "Theater production",
            "Preparing and decorating home to appeal to buyers",
            "Construction phase planning",
            "Event hosting"
        ],
        correct: 1,
        category: "Real Estate"
    },
    {
        topic: "events",
        question: "What is a seller concession?",
        answers: [
            "Price reduction",
            "Seller paying some of buyer's closing costs",
            "Seller remorse",
            "Extended closing date"
        ],
        correct: 1,
        category: "Purchase Process"
    }
];

// Export for use in game.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questions;
}
