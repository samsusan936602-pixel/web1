# Merchant Underwriting Identity Design

## Goal

Present ADVANINCH ONE consistently as the customer-facing retail brand while clearly disclosing that ADVANINCH INC operates the brand. Keep internal and unnecessary corporate information out of public storefront content.

## Public Identity Model

- Customer-facing brand: `ADVANINCH ONE`
- Operating legal entity: `ADVANINCH INC`
- Public relationship statement: `ADVANINCH ONE is operated by ADVANINCH INC.`
- Billing descriptor: `ADVANINCH ONE`
- Customer support email: `support@advaninchone.com`
- Customer support hours: `Monday-Friday`
- Transactional email sender: `ADVANINCH ONE <support@advaninchone.com>`

The storefront must not publicly display a natural person's name, EIN, company registration documents, banking information, internal or residential addresses, or the existing public support phone number.

## Source Of Truth

Public legal and brand copy remains in `public/locales/en/common.json`. React components consume translation keys and do not duplicate corporate wording. The Brevo helper supplies the transactional sender name and email, with the production environment configured to match the same identity.

## Footer

The footer keeps its navigation, support email, trust information, and payment-method presentation. It removes the street address and phone number.

The final legal block contains:

1. `© 2026 ADVANINCH ONE. All Rights Reserved.`
2. `ADVANINCH ONE is operated by ADVANINCH INC.`
3. `Customer Support: support@advaninchone.com`
4. `Business Hours: Monday-Friday`
5. The existing statement that customer charges appear as `ADVANINCH ONE`.

## Terms Of Service

The page title remains `ADVANINCH ONE Terms of Service`.

The introduction states:

`ADVANINCH ONE is a brand operated by ADVANINCH INC, a Colorado corporation ("Company"). Throughout these Terms, "ADVANINCH ONE", "we", "us", and "our" refer to ADVANINCH ONE and ADVANINCH INC.`

The customer-support section identifies ADVANINCH ONE, `support@advaninchone.com`, and `Monday-Friday`. It does not display an individual name, street address, phone number, or registration information. The payment section keeps `ADVANINCH ONE` as the customer-visible statement descriptor.

## Privacy Policy

The introduction states that ADVANINCH ONE is operated by ADVANINCH INC. The Data Controller section identifies:

- `Business Name: ADVANINCH ONE`
- `Legal Entity: ADVANINCH INC`
- `Contact: support@advaninchone.com`

No street address, personal name, phone number, EIN, registration document, or banking information is shown.

## Shipping, Returns, Contact, And About

- Shipping Policy begins with: `Orders are processed and fulfilled under ADVANINCH ONE, operated by ADVANINCH INC.`
- Returns & Refunds begins with: `This Refund Policy applies to purchases made through ADVANINCH ONE, a brand operated by ADVANINCH INC.`
- Contact Us uses the low-exposure structure: `ADVANINCH ONE Customer Support`, support email, and Monday-Friday hours. The footer and legal pages carry the operator disclosure.
- Our Story remains brand-led and ends with: `ADVANINCH ONE is operated by ADVANINCH INC.`
- Updated legal policies use `Last updated July 10, 2026.`

## Checkout And Transactional Email

Product, cart, and checkout disclosure identifies ADVANINCH ONE as the seller and explains that it is operated by ADVANINCH INC. Charges must always be described as appearing under `ADVANINCH ONE`.

Order and shipping email subjects and body copy remain branded as ADVANINCH ONE. The sender name is exactly `ADVANINCH ONE`, and the sender address is `support@advaninchone.com`. Transactional email body copy does not expose unrelated corporate or infrastructure details.

## Validation

The public compliance validator will enforce:

- Exact footer copyright and operator wording
- No public street address or support phone number
- Required operator wording in Terms, Privacy, Shipping, Returns, and About
- Exact `ADVANINCH ONE` billing descriptor
- Exact support email and transactional sender fallback
- No forbidden personal, tax, banking, or registration disclosure

Verification includes JSON parsing, TypeScript type checking, compliance validation, production build, local rendered-page checks, EC2 deployment, service health checks, and live checks for both apex and `www` domains.

## Out Of Scope

This change does not alter the legal company registration, Cloudflare email routing, Brevo authentication, payment-provider account ownership, checkout payment processing, return address supplied privately after authorization, or the existing product catalog.
