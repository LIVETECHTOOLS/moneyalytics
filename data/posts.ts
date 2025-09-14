const posts = [
  {
    "title": "Capital Budgeting",
    "slug": "capital-budgeting",
    "category": "budgeting",
    "image": "/images/blog/capital-budgeting.jpg",
    "excerpt": "Guide: Capital Budgeting",
    "date": "2025-09-01"
  },
  {
    "title": "Zero Based Budgeting Drawback",
    "slug": "zero-based-budgeting-drawback",
    "category": "budgeting",
    "image": "/images/blog/zero-based-budgeting-drawback.jpg",
    "excerpt": "Guide: Zero Based Budgeting Drawback",
    "date": "2025-09-01"
  },
  {
    "title": "Why Budgeting Is Worth It",
    "slug": "why-budgeting-is-worth-it",
    "category": "budgeting",
    "image": "/images/blog/why-budgeting-is-worth-it.jpg",
    "excerpt": "Guide: Why Budgeting Is Worth It",
    "date": "2025-09-01"
  },
  {
    "title": "Envelope Budgeting Benefit",
    "slug": "envelope-budgeting-benefit",
    "category": "budgeting",
    "image": "/images/blog/envelope-budgeting-benefit.jpg",
    "excerpt": "Guide: Envelope Budgeting Benefit",
    "date": "2025-09-01"
  },
  {
    "title": "How To Build Credit",
    "slug": "how-to-build-credit",
    "category": "credit",
    "image": "/images/blog/how-to-build-credit.jpg",
    "excerpt": "Guide: How To Build Credit",
    "date": "2025-09-01"
  },
  {
    "title": "Does Superman Have A Post Credit Scene",
    "slug": "does-superman-have-a-post-credit-scene",
    "category": "credit",
    "image": "/images/blog/does-superman-have-a-post-credit-scene.jpg",
    "excerpt": "Guide: Does Superman Have A Post Credit Scene",
    "date": "2025-09-01"
  },
  {
    "title": "How Many Post Credit Scenes In Fantastic 4",
    "slug": "how-many-post-credit-scenes-in-fantastic-4",
    "category": "credit",
    "image": "/images/blog/how-many-post-credit-scenes-in-fantastic-4.jpg",
    "excerpt": "Guide: How Many Post Credit Scenes In Fantastic 4",
    "date": "2025-09-01"
  },
  {
    "title": "Investing Vs Saving Long Term Wealth",
    "slug": "investing-vs-saving-long-term-wealth",
    "category": "investing",
    "image": "/images/blog/investing-vs-saving-long-term-wealth.jpg",
    "excerpt": "Guide: Investing Vs Saving Long Term Wealth",
    "date": "2025-09-01"
  },
  {
    "title": "No Tax On Overtime",
    "slug": "no-tax-on-overtime",
    "category": "tax",
    "image": "/images/blog/no-tax-on-overtime.jpg",
    "excerpt": "Guide: No Tax On Overtime",
    "date": "2025-09-01"
  },
  {
    "title": "When Does No Tax On Overtime Start",
    "slug": "when-does-no-tax-on-overtime-start",
    "category": "tax",
    "image": "/images/blog/when-does-no-tax-on-overtime-start.jpg",
    "excerpt": "Guide: When Does No Tax On Overtime Start",
    "date": "2025-09-01"
  },
  {
    "title": "Charter Savings Bank",
    "slug": "charter-savings-bank",
    "category": "saving",
    "image": "/images/blog/charter-savings-bank.jpg",
    "excerpt": "Canada guide: Charter Savings Bank",
    "date": "2025-08-01"
  },
  {
    "title": "Complete Savings",
    "slug": "complete-savings",
    "category": "saving",
    "image": "/images/blog/complete-savings.jpg",
    "excerpt": "Canada guide: Complete Savings",
    "date": "2025-08-01"
  },
  {
    "title": "Hmrc Savings Account Tax Warning",
    "slug": "hmrc-savings-account-tax-warning",
    "category": "tax",
    "image": "/images/blog/hmrc-savings-account-tax-warning.jpg",
    "excerpt": "Canada guide: Hmrc Savings Account Tax Warning",
    "date": "2025-08-01"
  },
  {
    "title": "Do I Have To Notify Hmrc Of Savings Interest",
    "slug": "do-i-have-to-notify-hmrc-of-savings-interest",
    "category": "saving",
    "image": "/images/blog/do-i-have-to-notify-hmrc-of-savings-interest.jpg",
    "excerpt": "Canada guide: Do I Have To Notify Hmrc Of Savings Interest",
    "date": "2025-08-01"
  },
  {
    "title": "Alterna Savings",
    "slug": "alterna-savings",
    "category": "saving",
    "image": "/images/blog/alterna-savings.jpg",
    "excerpt": "Canada guide: Alterna Savings",
    "date": "2025-08-01"
  },
  {
    "title": "Island Savings",
    "slug": "island-savings",
    "category": "saving",
    "image": "/images/blog/island-savings.jpg",
    "excerpt": "Canada guide: Island Savings",
    "date": "2025-08-01"
  },
  {
    "title": "Cst Savings",
    "slug": "cst-savings",
    "category": "saving",
    "image": "/images/blog/cst-savings.jpg",
    "excerpt": "Canada guide: Cst Savings",
    "date": "2025-08-01"
  },
  {
    "title": "Meridian Credit Union",
    "slug": "meridian-credit-union",
    "category": "investing",
    "image": "/images/blog/meridian-credit-union.jpg",
    "excerpt": "Canada guide: Meridian Credit Union",
    "date": "2025-08-01"
  },
  {
    "title": "How To Check Credit Score Rbc",
    "slug": "how-to-check-credit-score-rbc",
    "category": "investing",
    "image": "/images/blog/how-to-check-credit-score-rbc.jpg",
    "excerpt": "Canada guide: How To Check Credit Score Rbc",
    "date": "2025-08-01"
  },
  {
    "title": "How Much Tuition Credit Can I Claim",
    "slug": "how-much-tuition-credit-can-i-claim",
    "category": "investing",
    "image": "/images/blog/how-much-tuition-credit-can-i-claim.jpg",
    "excerpt": "Canada guide: How Much Tuition Credit Can I Claim",
    "date": "2025-08-01"
  },
  {
    "title": "How Much Disability Tax Credit Will I Get",
    "slug": "how-much-disability-tax-credit-will-i-get",
    "category": "tax",
    "image": "/images/blog/how-much-disability-tax-credit-will-i-get.jpg",
    "excerpt": "Canada guide: How Much Disability Tax Credit Will I Get",
    "date": "2025-08-01"
  },
  {
    "title": "Td Direct Investing",
    "slug": "td-direct-investing",
    "category": "investing",
    "image": "/images/blog/td-direct-investing.jpg",
    "excerpt": "Canada guide: Td Direct Investing",
    "date": "2025-08-01"
  },
  {
    "title": "Rbc Direct Investing Contact",
    "slug": "rbc-direct-investing-contact",
    "category": "investing",
    "image": "/images/blog/rbc-direct-investing-contact.jpg",
    "excerpt": "Canada guide: Rbc Direct Investing Contact",
    "date": "2025-08-01"
  },
  {
    "title": "How To Start Investing In Canada",
    "slug": "how-to-start-investing-in-canada",
    "category": "investing",
    "image": "/images/blog/how-to-start-investing-in-canada.jpg",
    "excerpt": "Canada guide: How To Start Investing In Canada",
    "date": "2025-08-01"
  },
  {
    "title": "What Is Mer In Investing",
    "slug": "what-is-mer-in-investing",
    "category": "investing",
    "image": "/images/blog/what-is-mer-in-investing.jpg",
    "excerpt": "Canada guide: What Is Mer In Investing",
    "date": "2025-08-01"
  },
  {
    "title": "Wealthsimple Tax",
    "slug": "wealthsimple-tax",
    "category": "tax",
    "image": "/images/blog/wealthsimple-tax.jpg",
    "excerpt": "Canada guide: Wealthsimple Tax",
    "date": "2025-08-01"
  },
  {
    "title": "Carbon Tax Rebate",
    "slug": "carbon-tax-rebate",
    "category": "tax",
    "image": "/images/blog/carbon-tax-rebate.jpg",
    "excerpt": "Canada guide: Carbon Tax Rebate",
    "date": "2025-08-01"
  },
  {
    "title": "What Is Line 15000 On Tax Return",
    "slug": "what-is-line-15000-on-tax-return",
    "category": "tax",
    "image": "/images/blog/what-is-line-15000-on-tax-return.jpg",
    "excerpt": "Canada guide: What Is Line 15000 On Tax Return",
    "date": "2025-08-01"
  },
  {
    "title": "Where Is Line 15000 On Tax Return",
    "slug": "where-is-line-15000-on-tax-return",
    "category": "tax",
    "image": "/images/blog/where-is-line-15000-on-tax-return.jpg",
    "excerpt": "Canada guide: Where Is Line 15000 On Tax Return",
    "date": "2025-08-01"
  },
  {
    "title": "Who Is Eligible For Carbon Tax Rebate",
    "slug": "who-is-eligible-for-carbon-tax-rebate",
    "category": "tax",
    "image": "/images/blog/who-is-eligible-for-carbon-tax-rebate.jpg",
    "excerpt": "Canada guide: Who Is Eligible For Carbon Tax Rebate",
    "date": "2025-08-01"
  },
  {
    "title": "When Is The Carbon Tax Rebate Paid In Alberta",
    "slug": "when-is-the-carbon-tax-rebate-paid-in-alberta",
    "category": "tax",
    "image": "/images/blog/when-is-the-carbon-tax-rebate-paid-in-alberta.jpg",
    "excerpt": "Canada guide: When Is The Carbon Tax Rebate Paid In Alberta",
    "date": "2025-08-01"
  },
  {
    "title": "Do I Have To Pay Tax On My Savings Uk",
    "slug": "do-i-have-to-pay-tax-on-my-savings-uk",
    "category": "tax",
    "image": "/images/blog/do-i-have-to-pay-tax-on-my-savings-uk.jpg",
    "excerpt": "UK guide: Do I Have To Pay Tax On My Savings Uk",
    "date": "2025-07-01"
  },
  {
    "title": "How Does Hmrc Collect Tax On Savings Interest",
    "slug": "how-does-hmrc-collect-tax-on-savings-interest",
    "category": "tax",
    "image": "/images/blog/how-does-hmrc-collect-tax-on-savings-interest.jpg",
    "excerpt": "UK guide: How Does Hmrc Collect Tax On Savings Interest",
    "date": "2025-07-01"
  },
  {
    "title": "How To Avoid Paying Tax On Savings",
    "slug": "how-to-avoid-paying-tax-on-savings",
    "category": "tax",
    "image": "/images/blog/how-to-avoid-paying-tax-on-savings.jpg",
    "excerpt": "UK guide: How To Avoid Paying Tax On Savings",
    "date": "2025-07-01"
  },
  {
    "title": "Pension Credit News",
    "slug": "pension-credit-news",
    "category": "saving",
    "image": "/images/blog/pension-credit-news.jpg",
    "excerpt": "UK guide: Pension Credit News",
    "date": "2025-07-01"
  },
  {
    "title": "Credit Spring",
    "slug": "credit-spring",
    "category": "saving",
    "image": "/images/blog/credit-spring.jpg",
    "excerpt": "UK guide: Credit Spring",
    "date": "2025-07-01"
  },
  {
    "title": "How Many Times Can You Get An Advance On Universal Credit",
    "slug": "how-many-times-can-you-get-an-advance-on-universal-credit",
    "category": "saving",
    "image": "/images/blog/how-many-times-can-you-get-an-advance-on-universal-credit.jpg",
    "excerpt": "UK guide: How Many Times Can You Get An Advance On Universal Credit",
    "date": "2025-07-01"
  },
  {
    "title": "Sustainable Investing Funds",
    "slug": "sustainable-investing-funds",
    "category": "investing",
    "image": "/images/blog/sustainable-investing-funds.jpg",
    "excerpt": "UK guide: Sustainable Investing Funds",
    "date": "2025-07-01"
  },
  {
    "title": "Is Investing Haram",
    "slug": "is-investing-haram",
    "category": "investing",
    "image": "/images/blog/is-investing-haram.jpg",
    "excerpt": "UK guide: Is Investing Haram",
    "date": "2025-07-01"
  },
  {
    "title": "Is Investing In Stocks Haram",
    "slug": "is-investing-in-stocks-haram",
    "category": "investing",
    "image": "/images/blog/is-investing-in-stocks-haram.jpg",
    "excerpt": "UK guide: Is Investing In Stocks Haram",
    "date": "2025-07-01"
  },
  {
    "title": "Check Car Tax",
    "slug": "check-car-tax",
    "category": "tax",
    "image": "/images/blog/check-car-tax.jpg",
    "excerpt": "UK guide: Check Car Tax",
    "date": "2025-07-01"
  },
  {
    "title": "List Of Tax Codes And What They Mean",
    "slug": "list-of-tax-codes-and-what-they-mean",
    "category": "tax",
    "image": "/images/blog/list-of-tax-codes-and-what-they-mean.jpg",
    "excerpt": "UK guide: List Of Tax Codes And What They Mean",
    "date": "2025-07-01"
  },
  {
    "title": "How Much Is Council Tax A Month",
    "slug": "how-much-is-council-tax-a-month",
    "category": "tax",
    "image": "/images/blog/how-much-is-council-tax-a-month.jpg",
    "excerpt": "UK guide: How Much Is Council Tax A Month",
    "date": "2025-07-01"
  },
  {
    "title": "Inheritance Tax When Second Parent Dies",
    "slug": "inheritance-tax-when-second-parent-dies",
    "category": "tax",
    "image": "/images/blog/inheritance-tax-when-second-parent-dies.jpg",
    "excerpt": "UK guide: Inheritance Tax When Second Parent Dies",
    "date": "2025-07-01"
  }
];
export default posts;