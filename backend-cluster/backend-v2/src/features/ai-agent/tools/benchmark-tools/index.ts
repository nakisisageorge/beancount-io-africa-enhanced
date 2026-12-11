/** Benchmark Regression Detection - Detects performance regressions in Beancount operations */
import { McpToolDescriptor } from '../../types';
import { READ_ONLY } from '../types';
import { withLedger } from '../utils';
import { z } from 'zod';

/** Benchmark regression detection tool */
const BENCHMARK_REGRESSION_TOOL: McpToolDescriptor = {
  name: 'benchmarkRegression',
  title: 'Benchmark Regression Detection',
  description: 'Detects performance regressions by comparing current vs historical benchmark metrics',
  annotations: READ_ONLY,
  inputSchema: z.object({
    operation: z.enum(['query', 'import', 'sync', 'ledger-load']),
    metric: z.enum(['duration', 'memory', 'cpu', 'throughput']),
    period: z.enum(['last24h', 'lastWeek', 'lastMonth', 'lastYear']),
    threshold: z.number().min(0.01).max(1).default(0.1),
    sampleSize: z.number().min(1).default(10)
  },
  outputSchema: z.object({
    regression: z.boolean(),
    current: z.number(),
    historical: z.number(),
    delta: z.number(),
    pValue: z.number(),
    significant: z.boolean(),
    details: z.string().optional()
  },
  execute: async (context, input) => {
    const { operation, metric, period, threshold, sampleSize } = input;
    
    // Get current benchmark metrics
    const currentMetrics = await context.services.benchmarkService.getCurrentMetrics(
      operation, 
      metric, 
      period,
      sampleSize
    );
    
    // Get historical metrics for comparison
    const historicalMetrics = await context.services.benchmarkService.getHistoricalMetrics(
      operation, 
      metric, 
      period
    );
    
    // Calculate regression metrics
    const regression = {
      regression: false,
      current: currentMetrics.value,
      historical: historicalMetrics.value,
      delta: (currentMetrics.value - historicalMetrics.value) / historicalMetrics.value,
      pValue: await context.services.benchmarkService.calculateStatisticalSignificance(
        currentMetrics, 
        historicalMetrics
      ),
      significant: (currentMetrics.value - historicalMetrics.value) / historicalMetrics.value > threshold
    };
    
    // Add details
    regression.details = `Operation: ${operation}, Metric: ${metric}, Period: ${period}`;
    if (regression.delta > 0.1) {
      regression.details += `; ${Math.round(regression.delta * 100)}% degradation`;
    }
    
    return regression;
  }
};

/** Register benchmark regression tool */
export const registerBenchmarkRegressionTool = (mcpTools: readonly McpToolDescriptor[]) => {
  return [...mcpTools, BENCHMARK_REGRESSION_TOOL];
};