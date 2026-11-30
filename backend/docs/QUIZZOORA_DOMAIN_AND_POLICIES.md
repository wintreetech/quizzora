# Quizzoora domain, merchant identity and policy handoff

Updated 30 November 2026. Code changes are confined to `frontend/` and `backend/`. This document is an implementation and launch checklist, not a card-network or legal certification.

## Identity supplied by the owner

- Service: **Quizzoora**, `https://quizzoora.com`.
- Operator: **Farnexio OÜ**.
- Address: **Harju maakond, Tallinn, Lasnamäe linnaosa, Kalevipoja põik 3-39, 13614, Estonia**.
- Support: **supprt@quizzoora.com**. This spelling is intentional and the owner confirmed that it works.
- The company registration number and VAT status were not supplied. Confirm the registered legal entity and add required registry/tax disclosures before public commercial launch; no registration number or tax status was invented.

## Implemented

The public brand, page titles, canonical domain, metadata, onboarding, Help, wallet wording, payment description and account emails use Quizzoora. The shared footer, five policy pages, Help and store disclose the operator, address and contact email. Both card-network logos remain local assets with their original proportions/colours and equal visual prominence; there is no certification, endorsement or universal card-acceptance claim.

Policy version `2026-11-30` includes Terms & conditions, Privacy, Refund & cancellation, Cookies & storage, and Payments & digital delivery. The policies distinguish original-method monetary refunds from entry-coin restorations, preserve statutory remedies, provide withdrawal instructions, identify the seller/controller, explain privacy rights and retention criteria, and give consumer-assistance links. The old EU ODR platform is not advertised.

Signup links directly to Terms and Privacy. New budget orders require an unchecked, explicit acceptance of current terms/refund/delivery information before payment. Backend validation rejects missing or outdated consent and snapshots the merchant and policy version/time on the order. This is **not a withdrawal waiver**. Existing owned orders retain their original purchase snapshots and retry flow. Purchase status shows the full reference and allows an order confirmation to be saved as a text file.

Internal database names, session cookies, storage keys, request headers, Render service identifiers and existing records deliberately retain legacy identifiers. Renaming them would break data/session continuity; they are not the public product brand.

The public Google Fonts stylesheet was removed; local system fonts avoid that external browser request. The example environment's embedded database credential was removed. The real `.env` was not rewritten. Rotate any previously shared database password in Atlas and update backend secrets privately.

## Connect the domain on Render

1. On the frontend Static Site, open **Settings → Custom Domains**, add **quizzoora.com**, and configure the exact DNS records Render supplies. Add/verify the `www` alias and redirect it to the root domain. Keep existing email MX, SPF, DKIM and DMARC records so the working support mailbox continues to work.
2. Optionally attach **api.quizzoora.com** to the backend Web Service and configure its DNS record using that service's actual Render hostname. This subdomain is a proposed backend address, not a claim it is already configured. Alternatively use the backend's verified existing HTTPS Render hostname.
3. Verify both domains in Render and wait for TLS issuance. Render handles HTTP-to-HTTPS redirects; production payments and cookies use HTTPS.
4. Set backend `APP_ORIGIN=https://quizzoora.com` and `SUPPORT_EMAIL=supprt@quizzoora.com`. Set `API_PUBLIC_URL` to the **actual verified backend origin**. If using `api.quizzoora.com`, set it to `https://api.quizzoora.com`; otherwise use the backend's HTTPS Render URL. Leave `DATABASE_NAME=quizora` unless performing a separate planned data migration. Keep `COOKIE_SAME_SITE=none` if retaining separate Render origins; `lax` can be used after both origins are HTTPS subdomains of the same site and tested.
5. Set frontend `VITE_API_URL` to the same backend origin, with no `/api` suffix, and rebuild/redeploy. Keep the SPA rewrite `/* → /index.html`.
6. Visit the backend's `/api/health`; verify signup/login, reset/verification email links, quiz play, wallet and policy navigation on the real domain. DNS attachment and SSL verification were not performed from this workspace.
7. Verify SMTP sender authorization separately: use a domain-authenticated sender, and configure SPF/DKIM/DMARC as directed by the email provider. Account emails now use the brand and support Reply-To. No real email was sent by this change.

`backend/render.yaml` supplies the selected frontend origin and support address for new Blueprint setups; applying a code change does not itself update an existing Render service's dashboard environment or DNS. Existing service names remain unchanged to avoid creating duplicate resources.

## Merchant and legal acceptance before enabling purchases

- Have the operator's legal adviser approve the final seller/consumer/privacy notices for the actual business, customer countries, VAT treatment, deployed providers, retention procedures and international transfers. Published policy text is not proof those operational procedures have been implemented.
- Have the acquirer/TransactWorld approve the business model, merchant country/entity, descriptor, settlement currencies, accepted card networks and final site. Logos do not confer permission or complete merchant onboarding. Use provider-approved brand assets and size/clear-space rules for the merchant configuration.
- The implementation makes no automatic withdrawal waiver. Any future digital-content exception requires an appropriate separate consent/acknowledgement, durable confirmation and legal review. Do not turn ordinary purchase acceptance into an implicit waiver.
- Test genuine hosted payment/authentication, delivery, provider callback/Inquiry, original-method refunds, duplicate notifications, failed purchases and card-dispute handling. Support review and automated ledger reconciliation are implemented; an automatic outbound provider refund API is not added by this change. Approved monetary refunds must be processed through the provider's authorized merchant process and verified back into the ledger.
- Confirm the store's total/tax treatment with the operator. No VAT registration number or tax engine was invented.
- Keep live payments disabled until those checks and the actual missing merchant credentials are resolved. This work did not charge a card, activate payment processing, change DNS, deploy Render services or certify network compliance.

## Sources reviewed on 30 November 2026

- [Visa's current merchant dispute guide](https://usa.visa.com/content/dam/VCOM/global/support-legal/documents/merchants-dispute-management-guidelines.pdf): disclosure of refund/cancellation terms and transaction evidence; merchant agreement and Visa Rules take precedence.
- [Visa brand resources](https://corporate.visa.com/en/about-visa/brand.html) and [Mastercard branding requirements](https://www.mastercard.com/brandcenter/us/en/brand-requirements/mastercard.html): logo configuration, contrast, clear space, legibility, proportions and merchant usage.
- [TTJA e-commerce guidance](https://ttja.ee/en/business-client/entrepreneurship/consumer-protection-requirements/e-commerce), [consumer complaints](https://ttja.ee/en/private-client/consumer-rights/consumer-rights-and-obligations/consumer-claims), and [EU withdrawal guidance](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm).
- [Estonian Tax and Customs Board accounting-record retention](https://www.emta.ee/en/admin/content/handbook_article/118) and [Estonian Data Protection Inspectorate](https://www.aki.ee/en).
- [Render custom-domain setup](https://render.com/docs/custom-domains).
