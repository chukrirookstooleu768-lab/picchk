/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum InsuranceCategory {
  PERSONAL = 'PERSONAL',
  CORPORATE = 'CORPORATE',
}

export interface InsuranceProduct {
  id: string;
  name: string;
  englishName: string;
  category: InsuranceCategory;
  shortDescription: string;
  detailedDescription: string;
  features: string[];
  coverageLimit: string;
  basePremium: number;
}

export interface ClaimForm {
  id: string;
  title: string;
  englishTitle: string;
  category: string;
  fileSize: string;
  fileType: string;
  downloadUrl: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface HZMBQuoteInput {
  routeType: 'HK_TO_GD' | 'GD_TO_HK' | 'HK_TO_MO';
  vehiclePlate: string;
  vehicleBrand: string;
  engineCc: number;
  driverAge: number;
  ncbValue: number; // No Claim Bonus: 0, 10, 20, 30, 40, 50, 60
  hasCommercialThirdParty: boolean;
  commercialLimit: number; // in CNY (e.g., 1,000,000 or 2,000,000)
}

export interface HZMBQuoteResult {
  compulsoryPremium: number; // 交強險
  commercialPremium: number; // 商業險
  hongkongThirdPartyPremium: number; // 香港三者險
  totalPremium: number;
  currency: 'HKD' | 'CNY';
}

export interface FeedbackFormInput {
  name: string;
  email: string;
  phone: string;
  policyNo?: string;
  subject: string;
  message: string;
}
