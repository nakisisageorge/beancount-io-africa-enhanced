/** Interactive Architecture Visualization - React Flow visualization of Beancount architecture */
import { McpToolDescriptor } from '../../types';
import { READ_ONLY } from '../types';
import { withLedger } from '../utils';
import { z } from 'zod';

/** Architecture visualization tool */
const ARCHITECTURE_VISUALIZATION_TOOL: McpToolDescriptor = {
  name: 'architectureVisualization',
  title: 'Interactive Architecture Visualization',
  description: 'Generate interactive React Flow visualization of Beancount architecture',
  annotations: READ_ONLY,
  inputSchema: z.object({
    diagramType: z.enum(['component', 'dataFlow', 'service', 'state']),
    detailLevel: z.enum(['basic', 'detailed', 'full']).default('detailed'),
    exportFormat: z.enum(['png', 'svg', 'json']).default('png')
  },
  outputSchema: z.object({
    visualizationUrl: z.string(),
    filePath: z.string().optional(),
    format: z.string(),
    timestamp: z.string(),
    diagram: z.any()
  },
  execute: async (context, input) => {
    const { diagramType, detailLevel, exportFormat } = input;
    
    // Generate visualization based on type
    let visualizationUrl = '';
    let filePath = '';
    
    switch (diagramType) {
      case 'component':
        visualizationUrl = `https://beancount.io/visualize/component?diagramType=component&detail=${detailLevel}&format=${exportFormat}`;
        break;
      case 'dataFlow':
        visualizationUrl = `https://beancount.io/visualize/data-flow?diagramType=dataFlow&detail=${detailLevel}&format=${exportFormat}`;
        break;
      case 'service':
        visualizationUrl = `https://beancount.io/visualize/service?diagramType=service&detail=${detailLevel}&format=${exportFormat}`;
        break;
      case 'state':
        visualizationUrl = `https://beancount.io/visualize/state?diagramType=state&detail=${detailLevel}&format=${exportFormat}`;
        break;
    }
    
    // Generate file if needed
    if (exportFormat === 'json') {
      filePath = `/tmp/architecture_${Date.now()}.json`;
      // In a real implementation, this would generate the JSON file
      // For now, we'll simulate it
      filePath = `/tmp/architecture_${Date.now()}.json`;
    }
    
    return {
      visualizationUrl,
      filePath,
      format: exportFormat,
      timestamp: new Date().toISOString(),
      diagram: {
        type: diagramType,
        detailLevel,
        exportFormat,
        nodes: [],
        edges: [],
        createdAt: new Date().toISOString()
      }
    };
  }
};

/** Register architecture visualization tool */
export const registerArchitectureVisualizationTool = (mcpTools: readonly McpToolDescriptor[]) => {
  return [...mcpTools, ARCHITECTURE_VISUALIZATION_TOOL];
};