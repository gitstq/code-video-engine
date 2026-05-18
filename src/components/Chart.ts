/**
 * Chart Component
 * Data visualization chart component supporting bar, line, and pie charts.
 */

import { ComponentNode, ChartProps, ChartType } from '../core/types';

/**
 * Create a Chart component node.
 * Renders a data visualization chart with animation support.
 * @param type - Type of chart ('bar', 'line', or 'pie')
 * @param data - Array of data points with label, value, and optional color
 * @param props - Chart properties
 * @returns Component node for the Chart
 *
 * @example
 * // Bar chart
 * Chart('bar', [
 *   { label: 'Jan', value: 65 },
 *   { label: 'Feb', value: 59 },
 *   { label: 'Mar', value: 80 },
 * ], { x: 100, y: 200, width: 800, height: 400 })
 *
 * // Line chart with custom colors
 * Chart('line', [
 *   { label: 'A', value: 10, color: '#FF6384' },
 *   { label: 'B', value: 20, color: '#36A2EB' },
 * ], { title: 'Sales Trend', animated: true })
 */
export function Chart(
  type: ChartType,
  data: Array<{ label: string; value: number; color?: string }>,
  props: Partial<ChartProps> = {}
): ComponentNode {
  return {
    type: 'Chart',
    props: {
      type,
      data,
      width: 600,
      height: 400,
      animated: true,
      animationDuration: 1,
      showGrid: true,
      showLabels: true,
      showValues: true,
      colors: [
        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
        '#FF9F40', '#FF6384', '#C9CBCF', '#7BC8A4', '#E7E9ED',
      ],
      x: 0,
      y: 0,
      ...props,
    },
  };
}
