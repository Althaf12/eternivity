/**
 * Who runs Eternivity, for the legal pages and the contact page. A detail that is missing
 * is left off the pages: the owner chose to show no postal address or phone number (December 2026).
 * Selling anything would make a legal name, address and phone number compulsory under India's
 * Consumer Protection (E-Commerce) Rules, 2020.
 */
export interface Operator {
  legalName?: string
  /** Company number, GSTIN or similar, with its label: "GSTIN 29ABCDE1234F1Z5" */
  registration?: string
  address?: string
  phone?: string
  grievanceOfficer?: string
  /** Where disputes are heard, such as "Bengaluru, Karnataka" */
  courts?: string
}

export const operator: Operator = {
  legalName: 'Mohammed Althaf Hussain',
  grievanceOfficer: 'Mohammed Althaf Hussain',
}

export const email = {
  general: 'contact@eternivity.com',
  privacy: 'privacy@eternivity.com',
  security: 'security@eternivity.com',
  abuse: 'abuse@eternivity.com',
}

/** Shown on every policy. Change it whenever the wording of one changes. */
export const policiesUpdated = '24 December 2026'
