import { business } from "./business";
export type PolicyType =
  "terms" | "privacy" | "refunds" | "cookies" | "payments";
const seller = `${business.company}, ${business.address}, ${business.country}. Contact: ${business.supportEmail}. Website: ${business.website}.`;
export const policies: Record<
  PolicyType,
  { title: string; introduction: string; sections: [string, string][] }
> = {
  terms: {
    title: "Terms & conditions",
    introduction:
      "These terms explain your account, digital quiz access and purchases on quizzoora.com. Mandatory consumer rights always apply.",
    sections: [
      [
        "1. Service operator",
        `${seller} References to “we” mean Farnexio OÜ; “you” means the person using the service. Quizzoora is the service name.`,
      ],
      [
        "2. Eligibility and accounts",
        "You must be at least 18 and legally able to enter into a contract. Give accurate account information, keep your password private and use an account you control. Notify us about unauthorized access. You can browse public quizzes without a purchase; participation and saved results require an account.",
      ],
      [
        "3. The service",
        "Quizzoora provides digital quizzes, answer explanations, progress tracking, friend challenges and hosted competitions. Free quizzes display Free. Paid entries show the coin fee and included attempts before confirmation. Coins buy access, not answers, higher scores or promised results. Correct answers normally earn 100 score points; these are not spendable wallet coins.",
      ],
      [
        "4. Prices and purchases",
        "Top-ups are one-time purchases, not subscriptions. Checkout shows the selected coin allocation, total payable and USD or EUR currency before authorization. Your order reference identifies the purchase; a pending order is not evidence of payment. Coins are delivered after independent provider verification. Use only a payment method you are authorized to use. See Payments & delivery for the full process.",
      ],
      [
        "5. Coin access",
        "Coins are closed-platform digital access credits. They do not expire, cannot be transferred, and have no cash redemption value. They are not deposits, investments or general payment currency. Every new paid entry requires confirmation unless a purchased included attempt remains. Existing purchased attempts keep their agreed terms. The no-cash-redemption rule never prevents a monetary refund required by consumer law.",
      ],
      [
        "6. Fair play and content",
        "Do not automate answers, manipulate billing or scores, exploit vulnerabilities, use stolen payment information, harass others, impersonate users or publish unlawful or infringing content. Organizers must have permission for content they publish. We may restrict abusive activity with recorded reasons; contact support to request review. We do not offer betting, staking, cash-out or real-money prizes.",
      ],
      [
        "7. Timers and service problems",
        "The server checks scoring and deadlines. Timers continue during disconnection. Reconnecting to an existing paid attempt does not charge again. Verified failures that prevent launch and eligible host cancellations can restore entry coins once. These operational rules do not limit legal remedies for defective or undelivered digital services.",
      ],
      [
        "8. Withdrawal and refunds",
        "The Refund & cancellation policy explains withdrawal, original-payment-method refunds and entry-coin restorations. Agreeing to these terms, registering, buying or using coins does not by itself waive a statutory withdrawal right. Any digital-content or service exception requires the conditions and separate acknowledgements prescribed by applicable law. We do not apply a blanket all-sales-final policy.",
      ],
      [
        "9. Accounts and changes",
        "Request account deletion in Settings or by email. We review requests and preserve records where legally necessary. We may maintain the service and update terms prospectively, communicating material changes as required. Updates do not retrospectively change confirmed purchases or remove statutory rights. Contact support about an outstanding paid balance if access is permanently discontinued.",
      ],
      [
        "10. Responsibility",
        "We take reasonable care in providing the service and correcting reported problems. Quiz explanations are for general interest. Nothing here excludes responsibility or remedies that cannot lawfully be excluded. You retain the right to dispute a transaction with your issuer, and may request human review of a restriction or payment hold.",
      ],
      [
        "11. Complaints and law",
        `Email ${business.supportEmail} with your username, relevant reference and requested resolution. We respond to written consumer complaints within 15 days, or explain a justified delay and next steps. Estonian law governs, without removing mandatory protections or access to competent courts in your country of residence where applicable. Eligible consumers may seek assistance from TTJA, an appropriate consumer dispute body or their local European Consumer Centre.`,
      ],
      [
        "12. Card-network marks",
        "Visa and Mastercard names and marks belong to their respective owners. They do not imply sponsorship, endorsement or compliance certification. Acceptance of a specific card depends on the merchant arrangement, provider and issuer; available methods are confirmed at checkout.",
      ],
    ],
  },
  privacy: {
    title: "Privacy policy",
    introduction:
      "How Farnexio OÜ handles personal data when you browse, register, play or purchase on Quizzoora.",
    sections: [
      [
        "1. Controller and contact",
        `${seller} Farnexio OÜ is the data controller for operating Quizzoora. Contact the support email above for privacy requests. We may carry out proportionate identity checks before disclosing or changing personal information.`,
      ],
      [
        "2. Data we process",
        "Account details include email, display name, username, password hash, eligibility confirmation and profile preferences. Service data includes quiz answers, scores, attempts, participation, onboarding progress and submitted content. Financial records include wallet entries, purchase amounts, currency, order references, provider statuses and reversals. Technical information can include IP address, request data and audit or security records. Support messages contain the information you provide.",
      ],
      [
        "3. Purposes and legal bases",
        "We process account, gameplay and purchase data to perform the service contract; accounting information to meet legal obligations; and security, support, dispute and aggregate usage records for our legitimate interests in protecting and improving the service. Where consent is needed we request it separately; it can be withdrawn without affecting earlier lawful processing. Required account and transaction information is necessary for the corresponding features.",
      ],
      [
        "4. Visibility",
        "Public standings can show your display name, username, scores and performance. Email and authentication details remain private. A private profile in Settings removes you from public solo standings. Participants in a live room can see participation and results. Authorized staff access relevant records for support, moderation, security and financial review.",
      ],
      [
        "5. Providers and recipients",
        "Infrastructure, database and email providers process data to host the service, store records and deliver account messages. TransactWorld handles hosted payments and verification when enabled. Payment requests can include reference, amount, currency and IP address. Quizzoora does not collect or store full card numbers or CVV. Payment providers and issuers also process data under their own notices. We may disclose information to authorities where lawfully required or to establish or defend claims. Contact us for information on providers involved in your request.",
      ],
      [
        "6. International processing",
        "Provider infrastructure may process information outside your country, including outside the EEA. Where required, transfers must use a lawful safeguard such as an adequacy decision or approved contractual protections. Contact us about the safeguards applicable to your information. We do not promise that all processing takes place in Estonia.",
      ],
      [
        "7. Retention",
        "Account and gameplay records are kept while needed to provide the account and resolve related issues. Deletion is reviewed rather than instantly erasing all records. Accounting source documents are generally retained for seven years after the end of the financial year of recording, with longer retention where specifically required by law or a dispute. Support and security retention depends on the issue, relevant claim periods and continued necessity. Sessions expire after seven days, password-reset links after 30 minutes and verification links after 24 hours. Data no longer needed is removed or anonymized subject to backup cycles and legal holds.",
      ],
      [
        "8. Your rights",
        `Subject to applicable conditions, you may request access, correction, deletion, restriction, portability and objection to processing, or withdraw consent. Email ${business.supportEmail}. We normally respond within one month; any lawful extension will be explained. You may complain to the Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon) or your local supervisory authority. Contacting us first is not a condition of your right to complain.`,
      ],
      [
        "9. Automated functions and review",
        "Servers calculate scores, deadlines, duplicate-payment checks and wallet holds. These functions operate the service and protect payment integrity, but are not guarantees against all errors or fraud. Contact support with the relevant reference to request review of a score, restriction or hold.",
      ],
      [
        "10. Storage and updates",
        "The Cookies & storage notice explains browser storage and provider checkout. We do not currently add third-party advertising trackers. If optional tracking is introduced, the required notice and prior consent controls will apply. Material privacy changes will be dated and communicated where required.",
      ],
    ],
  },
  refunds: {
    title: "Refund & cancellation policy",
    introduction:
      "Payment refunds, statutory withdrawal and quiz-entry coin restorations are different. Your mandatory consumer rights take priority.",
    sections: [
      [
        "1. Seller and requests",
        `${seller} Include your account email or username, order reference, purchase date and requested resolution. Never send full card numbers, CVV codes or passwords.`,
      ],
      [
        "2. Withdrawal",
        "Where EU/EEA or other applicable consumer law gives a withdrawal right, you may cancel within 14 days after the contract is concluded by emailing an unambiguous statement. The optional model below can be used. Registration, general terms, ordinary payment confirmation or use of coins is not, on its own, an express waiver. Any lawful digital-content or service exception must meet applicable consent and confirmation requirements. No blanket all-purchases-final rule applies.",
      ],
      [
        "3. Payment refunds",
        "For a valid statutory withdrawal, we reimburse without undue delay and no later than 14 days after receiving the notice, subject to applicable law. Other legally due refunds follow their relevant deadline. Refunds go to the original payment method unless you expressly agree otherwise without extra fees. Issuer posting times vary. Wallet credits are not substituted for money where a monetary refund is legally due.",
      ],
      [
        "4. Missing, duplicate or incorrect delivery",
        "If your bank shows a debit but your coins are missing, keep the order reference and contact us. We investigate provider records before correcting the wallet or arranging a refund of an eligible captured payment. Repeated requests do not create duplicate credits. Report incorrect or unauthorized transactions promptly to us and your issuer; contacting support does not remove card dispute rights.",
      ],
      [
        "5. Entry-coin restorations",
        "Resume the same paid attempt without another charge. Support can restore eligible entry coins once if a verified platform failure prevented launch. Wrong answers, losing and voluntary exits do not ordinarily qualify for discretionary entry restorations. This does not exclude statutory remedies for defective or undelivered services. Score points and badges are not wallet coins or money.",
      ],
      [
        "6. Canceled events",
        "Eligible host-canceled competitions restore their entry coins once. Cancellation of a tournament round restores the qualifying pass once. These wallet restorations are recorded and do not create cash withdrawals. Contact us separately where a cancellation also gives a legal entitlement to a payment refund.",
      ],
      [
        "7. Reversals and holds",
        "Verified payment reversals remove corresponding purchased coins. If already spent, a review hold can restrict new spending until reconciled. Support reviews disputed adjustments. Reconciliation does not charge your card again, impose a separate penalty or replace a legally due refund.",
      ],
      [
        "8. Optional withdrawal statement",
        `To: ${business.company}, ${business.address}, ${business.country}; ${business.supportEmail}. I give notice that I withdraw from my contract for this Quizzoora coin purchase: [order reference and purchase date]. Name: [your name]. Account email: [your email]. Date: [date]. Send by email, or sign if submitting on paper.`,
      ],
      [
        "9. Unresolved complaints",
        "We respond to written consumer complaints within 15 days or explain a justified delay and next steps. Eligible consumers may contact TTJA, the relevant Consumer Disputes Committee or their local European Consumer Centre. Access to competent courts and card-issuer dispute rights remain intact.",
      ],
    ],
  },
  cookies: {
    title: "Cookies & browser storage",
    introduction: "How quizzoora.com remembers your session and preferences.",
    sections: [
      ["1. Operator", seller],
      [
        "2. Necessary session cookie",
        "The HttpOnly cookie quizora_session links your browser to a server session for signed-in features. It expires after seven days and signing out revokes the session. Production uses secure HTTPS cookies. Public browsing does not require sign-in. The legacy technical cookie name is kept to preserve existing sessions.",
      ],
      [
        "3. Preferences and request recovery",
        "Local storage remembers bookmarks, theme and sidebar preferences under quizora-saved, quizora-theme and quizora-sidebar until changed or cleared. Session storage holds participation request keys and return destinations for duplicate prevention and navigation, normally for the browser tab session. These legacy key names preserve preferences after rebranding. Passwords and session credentials are not put in local storage.",
      ],
      [
        "4. Provider pages and usage",
        "Payment-provider pages may use their own necessary cookies under their policies. Quizzoora records first-party store and purchase events on the server for usage and delivery investigation; these are not advertising cookies. There are currently no third-party advertising trackers. Optional non-essential tracking, if introduced, requires the applicable notice and prior consent controls.",
      ],
      [
        "5. Your controls",
        "Manage cookies and storage in browser settings. Clearing the session cookie signs you out. Clearing local storage removes browser bookmarks and display preferences, not your account, server results or financial records. Blocking necessary storage may prevent account or payment-recovery features from working. Request account deletion separately in Settings or by email.",
      ],
    ],
  },
  payments: {
    title: "Payments & digital delivery",
    introduction:
      "Know the seller, total and delivery process before authorizing a purchase.",
    sections: [
      [
        "1. Merchant",
        `${seller} Farnexio OÜ is the seller; Quizzoora is the service name. Use the support email for customer service, payment and delivery enquiries.`,
      ],
      [
        "2. What you buy",
        "Coins unlock paid quiz attempts and approved event entries. Top-ups are one-time digital purchases with no physical shipment or recurring subscription. Coins are not transferable or redeemable for cash, and cannot be used for betting. There are no real-money prizes. Purchase size never improves your score.",
      ],
      [
        "3. Amount and currency",
        "Choose 10–500 in USD or EUR. The server shows the current retail rate, whole-coin allocation and exact payable total before you confirm. EUR uses the dated reference displayed in the store; your bank's exchange rate and issuer charges may differ. The displayed order total is the amount requested from the provider, including taxes required for that transaction. No additional platform fee is added after confirmation.",
      ],
      [
        "4. Payment authorization",
        "When enabled, payment takes place on TransactWorld's hosted page. Follow its authentication steps and use a payment method you are authorized to use. We do not store full card numbers or CVV. Methods, authentication and currencies depend on merchant approval, provider availability and your issuer. Logos do not guarantee acceptance of a specific card.",
      ],
      [
        "5. Electronic delivery",
        "Coins are credited to the signed-in account after independent provider verification. There is no shipping charge. A browser return alone does not authorize credit; pending is not paid. Provider or network delays can postpone verification. Keep the reference, use the purchase-status check and contact support if debited without delivery. Do not pay again solely because the return page failed.",
      ],
      [
        "6. Records and remedies",
        "Purchase status and wallet history show amount, currency, coin allocation and status. Save the order confirmation for your records. The Refund & cancellation policy describes withdrawal, original-method refunds, failed delivery and disputes. Normal purchase confirmation does not waive statutory rights.",
      ],
      [
        "7. Network marks",
        "Visa and Mastercard marks belong to their respective owners and are displayed with their original colours and proportions. Neither network operates or endorses Quizzoora. We do not claim network certification. Real payments remain subject to provider onboarding, the merchant agreement and applicable rules.",
      ],
    ],
  },
};
