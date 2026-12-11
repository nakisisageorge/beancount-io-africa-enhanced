/** African Financial MCP Tools - African financial features for Beancount */
import { McpToolDescriptor } from './types';
import { READ_ONLY, APPEND, DESTRUCTIVE, IDEMPOTENT_DESTRUCTIVE } from '../types';
import { ledgerSelection, mcpRequestId } from '../types';
import { withLedger } from '../utils';
import { z } from 'zod';

// African currencies
const AFRICAN_CURRENCIES = [
  'NGN', 'KES', 'GHS', 'XOF', 'XAF', 'ZAR', 'UGX', 'TZS', 'RWF', 'ETB',
  'ZMW', 'MWK', 'BWP', 'NAD', 'CDF', 'AOA', 'MZN', 'MUR', 'SCR', 'ZWL',
  'EGP', 'MAD', 'TND', 'DZD'
];

/** African currency tool */
const AFRICAN_CURRENCY_TOOL: McpToolDescriptor = {
  name: 'africanCurrency',
  title: 'African Currency Lookup',
  description: 'Look up currency information for African currencies',
  annotations: READ_ONLY,
  inputSchema: z.object({
    currency: z.string().regex(/^[A-Z]{3}$/, 'Must be 3 uppercase letters'),
    country: z.string().optional()
  }),
  outputSchema: z.object({
    currency: z.string(),
    country: z.string().optional(),
    isoCode: z.string(),
    numericCode: z.number(),
    decimalPlaces: z.number().default(2),
    symbol: z.string(),
    name: z.string()
  }),
  execute: async (context, input) => {
    const { currency, country } = input;
    const currencyData = {
      NGN: { country: 'Nigeria', isoCode: 'NGN', numericCode: 566, decimalPlaces: 2, symbol: '₦', name: 'Naira' },
      KES: { country: 'Kenya', isoCode: 'KES', numericCode: 434, decimalPlaces: 2, symbol: 'KSh', name: 'Shilling' },
      GHS: { country: 'Ghana', isoCode: 'GHS', numericCode: 938, decimalPlaces: 2, symbol: '₵', name: 'Cedi' },
      XOF: { country: 'Benin', isoCode: 'XOF', numericCode: 979, decimalPlaces: 2, symbol: 'FCFA', name: 'CFA Franc BCEAO' },
      XAF: { country: 'Cameroon', isoCode: 'XAF', numericCode: 950, decimalPlaces: 2, symbol: 'FCFA', name: 'CFA Franc BEAC' },
      ZAR: { country: 'South Africa', isoCode: 'ZAR', numericCode: 710, decimalPlaces: 2, symbol: 'R', name: 'Rand' },
      UGX: { country: 'Uganda', isoCode: 'UGX', numericCode: 810, decimalPlaces: 0, symbol: 'Ush', name: 'Shilling' },
      TZS: { country: 'Tanzania', isoCode: 'TZS', numericCode: 833, decimalPlaces: 0, symbol: 'TZS', name: 'Shilling' },
      RWF: { country: 'Rwanda', isoCode: 'RWF', numericCode: 696, decimalPlaces: 0, symbol: 'RWF', name: 'Franc' },
      ETB: { country: 'Ethiopia', isoCode: 'ETB', numericCode: 786, decimalPlaces: 2, symbol: 'Br', name: 'Birr' },
      ZMW: { country: 'Zambia', isoCode: 'ZMW', numericCode: 894, decimalPlaces: 0, symbol: 'Z', name: 'Kwacha' },
      MWK: { country: 'Malawi', isoCode: 'MWK', numericCode: 591, decimalPlaces: 0, symbol: 'MK', name: 'Kwacha' },
      BWP: { country: 'Botswana', isoCode: 'BWP', numericCode: 952, decimalPlaces: 2, symbol: 'BWP', name: 'Pula' },
      NAD: { country: 'Namibia', isoCode: 'NAD', numericCode: 532, decimalPlaces: 2, symbol: 'N$', name: 'Dollar' },
      CDF: { country: 'Congo', isoCode: 'CDF', numericCode: 110, decimalPlaces: 0, symbol: 'FC', name: 'Franc' },
      AOA: { country: 'Angola', isoCode: 'AOA', numericCode: 973, decimalPlaces: 2, symbol: 'AOA', name: 'Kwanza' },
      MZN: { country: 'Mozambique', isoCode: 'MZN', numericCode: 933, decimalPlaces: 2, symbol: 'MZN', name: 'Metical' },
      MUR: { country: 'Mauritius', isoCode: 'MUR', numericCode: 420, decimalPlaces: 2, symbol: 'M', name: 'Rupee' },
      SCR: { country: 'Seychelles', isoCode: 'SCR', numericCode: 773, decimalPlaces: 2, symbol: 'S', name: 'Rupee' },
      ZWL: { country: 'Zimbabwe', isoCode: 'ZWL', numericCode: 998, decimalPlaces: 0, symbol: '$', name: 'Dollar' },
      EGP: { country: 'Egypt', isoCode: 'EGP', numericCode: 825, decimalPlaces: 2, symbol: '£', name: 'Pound' },
      MAD: { country: 'Morocco', isoCode: 'MAD', numericCode: 504, decimalPlaces: 2, symbol: 'DH', name: 'Dirham' },
      TND: { country: 'Tunisia', isoCode: 'TND', numericCode: 718, decimalPlaces: 2, symbol: 'D', name: 'Dinar' },
      DZD: { country: 'Algeria', isoCode: 'DZD', numericCode: 160, decimalPlaces: 2, symbol: 'دج', name: 'Dinar' }
    };
    
    const data = currencyData[currency] || currencyData[country || ''];
    if (!data) {
      return {
        error: `Currency ${currency} not found in African currencies list`
      };
    }
    
    return data;
  }
};

/** African mobile money tool */
const AFRICAN_MOBILE_MONEY_TOOL: McpToolDescriptor = {
  name: 'africanMobileMoney',
  title: 'African Mobile Money',
  description: 'Look up African mobile money provider information',
  annotations: READ_ONLY,
  inputSchema: z.object({
    provider: z.enum(['M-Pesa', 'MTN MoMo', 'Airtel Money', 'Orange Money', 'Wave', 'EcoCash', 'Paga', 'OPay', 'Flutterwave', 'Chipper Cash', 'WorldRemit', 'Paystack', 'Vodacom M-Pesa', 'Tigo Pesa', 'Halopesa', 'EazzyPay', 'M-Pawa', 'MoKash']),
    country: z.string().optional()
  }),
  outputSchema: z.object({
    provider: z.string(),
    country: z.string().optional(),
    apiUrl: z.string(),
    agentNumber: z.string(),
    agentType: z.string(),
    currency: z.string(),
    transactionLimits: z.object({
      daily: z.number().optional(),
      weekly: z.number().optional(),
      monthly: z.number().optional()
    })
  }),
  execute: async (context, input) => {
    const { provider, country } = input;
    const providers = {
      'M-Pesa': { country: 'Kenya', apiUrl: 'https://api.safaricom.co.ke', agentNumber: '1769', agentType: 'mobile', currency: 'KES', transactionLimits: { daily: 30000, weekly: 100000, monthly: 300000 } },
      'MTN MoMo': { country: 'Uganda', apiUrl: 'https://api.mtnmomo.com', agentNumber: '1234', agentType: 'mobile', currency: 'UGX', transactionLimits: { daily: 50000, weekly: 200000, monthly: 500000 } },
      'Airtel Money': { country: 'Tanzania', apiUrl: 'https://api.airtelmoney.com', agentNumber: '5678', agentType: 'mobile', currency: 'TZS', transactionLimits: { daily: 20000, weekly: 100000, monthly: 200000 } },
      'Orange Money': { country: 'Senegal', apiUrl: 'https://api.orange-senegal.sn', agentNumber: '9012', agentType: 'mobile', currency: 'XOF', transactionLimits: { daily: 25000, weekly: 100000, monthly: 300000 } },
      'Wave': { country: 'Senegal', apiUrl: 'https://api.wave.sn', agentNumber: '3456', agentType: 'mobile', currency: 'XOF', transactionLimits: { daily: 10000, weekly: 50000, monthly: 100000 } },
      'EcoCash': { country: 'Zimbabwe', apiUrl: 'https://api.ecocash.co.zw', agentNumber: '7890', agentType: 'mobile', currency: 'ZWL', transactionLimits: { daily: 20000, weekly: 50000, monthly: 150000 } },
      'Paga': { country: 'Nigeria', apiUrl: 'https://api.paga.ng', agentNumber: '1122', agentType: 'mobile', currency: 'NGN', transactionLimits: { daily: 50000, weekly: 150000, monthly: 300000 } },
      'OPay': { country: 'Nigeria', apiUrl: 'https://api.opay.ng', agentNumber: '3344', agentType: 'mobile', currency: 'NGN', transactionLimits: { daily: 30000, weekly: 100000, monthly: 200000 } },
      'Flutterwave': { country: 'Nigeria', apiUrl: 'https://api.flutterwave.com', agentNumber: '5566', agentType: 'api', currency: 'NGN', transactionLimits: { daily: 100000, weekly: 500000, monthly: 1000000 } },
      'Chipper Cash': { country: 'Nigeria', apiUrl: 'https://api.chippercash.com', agentNumber: '7788', agentType: 'mobile', currency: 'NGN', transactionLimits: { daily: 20000, weekly: 100000, monthly: 250000 } },
      'WorldRemit': { country: 'Various', apiUrl: 'https://api.worldremit.com', agentNumber: '1122', agentType: 'api', currency: 'USD', transactionLimits: { daily: 5000, weekly: 20000, monthly: 50000 } },
      'Paystack': { country: 'Nigeria', apiUrl: 'https://api.paystack.com', agentNumber: '3344', agentType: 'api', currency: 'NGN', transactionLimits: { daily: 10000, weekly: 50000, monthly: 100000 } },
      'Vodacom M-Pesa': { country: 'Tanzania', apiUrl: 'https://api.vodacom.co.tz', agentNumber: '1234', agentType: 'mobile', currency: 'TZS', transactionLimits: { daily: 25000, weekly: 100000, monthly: 250000 } },
      'Tigo Pesa': { country: 'Senegal', apiUrl: 'https://api.tigopesa.sn', agentNumber: '9012', agentType: 'mobile', currency: 'XOF', transactionLimits: { daily: 15000, weekly: 50000, monthly: 150000 } },
      'Halopesa': { country: 'Senegal', apiUrl: 'https://api.halopesa.sn', agentNumber: '3456', agentType: 'mobile', currency: 'XOF', transactionLimits: { daily: 10000, weekly: 50000, monthly: 100000 } },
      'EazzyPay': { country: 'Nigeria', apiUrl: 'https://api.eazzypay.com', agentNumber: '7788', agentType: 'mobile', currency: 'NGN', transactionLimits: { daily: 15000, weekly: 50000, monthly: 150000 } },
      'M-Pawa': { country: 'Kenya', apiUrl: 'https://api.m-pawa.co.ke', agentNumber: '1234', agentType: 'mobile', currency: 'KES', transactionLimits: { daily: 25000, weekly: 100000, monthly: 250000 } },
      'MoKash': { country: 'Nigeria', apiUrl: 'https://api.mokash.com', agentNumber: '5566', agentType: 'mobile', currency: 'NGN', transactionLimits: { daily: 25000, weekly: 50000, monthly: 200000 } }
    };
    
    const data = providers[provider] || (country ? providers[provider.replace(country, '')] : null);
    if (!data) {
      return {
        error: `Provider ${provider} not found in African mobile money providers list`
      };
    }
    
    return data;
  }
};

/** African financial tools registration */
export const AFRICAN_MCP_TOOLS: readonly McpToolDescriptor[] = [
  AFRICAN_CURRENCY_TOOL,
  AFRICAN_MOBILE_MONEY_TOOL
];

/** Register African tools with the main MCP registry */
export const registerAfricanTools = (mcpTools: readonly McpToolDescriptor[]) => {
  return [...mcpTools, ...AFRICAN_MCP_TOOLS];
};