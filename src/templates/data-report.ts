/**
 * Data Report Video Template
 * 16:9 horizontal format for data visualization reports.
 * Features animated charts, title cards, and data callouts.
 */

import { VideoComposition } from '../core/composition';
import { Scene } from '../core/scene';
import { Text } from '../components/Text';
import { Rect } from '../components/Rect';
import { Chart } from '../components/Chart';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { Subtitle } from '../components/Subtitle';
import { Circle } from '../components/Circle';

/** Configuration for the data report template */
export interface DataReportTemplateConfig {
  /** Report title */
  title: string;
  /** Report subtitle or date */
  subtitle?: string;
  /** Key metrics to display */
  metrics?: Array<{
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
    color?: string;
  }>;
  /** Chart data */
  charts?: Array<{
    type: 'bar' | 'line' | 'pie';
    title: string;
    data: Array<{ label: string; value: number; color?: string }>;
  }>;
  /** Total duration in seconds (default: 20) */
  duration?: number;
  /** Font family */
  fontFamily?: string;
}

/**
 * Create a data report video composition (16:9 horizontal format).
 * @param config - Template configuration
 * @returns A VideoComposition ready for rendering
 *
 * @example
 * const composition = dataReportTemplate({
 *   title: 'Q4 2024 Revenue Report',
 *   subtitle: 'Annual Performance Summary',
 *   metrics: [
 *     { label: 'Total Revenue', value: 1250000, prefix: '$' },
 *     { label: 'Growth Rate', value: 23.5, suffix: '%' },
 *   ],
 *   charts: [
 *     {
 *       type: 'bar',
 *       title: 'Monthly Revenue',
 *       data: [
 *         { label: 'Oct', value: 380000 },
 *         { label: 'Nov', value: 420000 },
 *         { label: 'Dec', value: 450000 },
 *       ],
 *     },
 *   ],
 * });
 */
export function dataReportTemplate(
  config: DataReportTemplateConfig
): VideoComposition {
  const duration = config.duration || 20;
  const fontFamily = config.fontFamily || 'sans-serif';

  // Calculate scene durations
  const hasMetrics = (config.metrics?.length ?? 0) > 0;
  const hasCharts = (config.charts?.length ?? 0) > 0;
  const sceneCount = 1 + (hasMetrics ? 1 : 0) + (hasCharts ? config.charts!.length : 0);
  const sceneDuration = duration / sceneCount;

  // Create composition with 16:9 format (1920x1080)
  const composition = new VideoComposition({
    width: 1920,
    height: 1080,
    fps: 30,
    duration,
    backgroundColor: '#0f0f23',
  });

  // Scene 1: Title card
  const titleScene = new Scene('title', 0, sceneDuration, 'Title Card');
  titleScene.setBackground('#0f0f23');

  titleScene.addLayer({
    type: 'AbsoluteFill',
    props: {},
    children: [
      // Decorative elements
      Rect({
        x: 0,
        y: 0,
        width: 1920,
        height: 1080,
        gradient: {
          type: 'linear',
          start: 135,
          stops: [
            { offset: 0, color: '#0f0f23' },
            { offset: 0.5, color: '#1a1a3e' },
            { offset: 1, color: '#0f0f23' },
          ],
        },
      }),
      // Accent line
      Rect({
        x: 860,
        y: 380,
        width: 200,
        height: 4,
        fill: '#4ECDC4',
        borderRadius: 2,
      }),
      // Title
      Text(config.title, {
        x: 960,
        y: 440,
        fontSize: 64,
        fontFamily,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        maxWidth: 1600,
      }),
      // Subtitle
      ...(config.subtitle
        ? [
            Text(config.subtitle, {
              x: 960,
              y: 540,
              fontSize: 28,
              fontFamily,
              color: 'rgba(255, 255, 255, 0.6)',
              textAlign: 'center',
            }),
          ]
        : []),
      // Bottom accent
      Rect({
        x: 860,
        y: 620,
        width: 200,
        height: 4,
        fill: '#4ECDC4',
        borderRadius: 2,
      }),
    ],
  });

  composition.addScene(titleScene);

  let currentSceneIndex = 1;

  // Scene: Key metrics
  if (hasMetrics && config.metrics) {
    const startTime = sceneDuration * currentSceneIndex;
    const metricsScene = new Scene('metrics', startTime, startTime + sceneDuration, 'Key Metrics');
    metricsScene.setBackground('#0f0f23');

    const metricChildren: any[] = [
      // Background
      Rect({
        x: 0,
        y: 0,
        width: 1920,
        height: 1080,
        gradient: {
          type: 'linear',
          start: 180,
          stops: [
            { offset: 0, color: '#0f0f23' },
            { offset: 1, color: '#1a1a3e' },
          ],
        },
      }),
      // Section title
      Text('Key Metrics', {
        x: 960,
        y: 80,
        fontSize: 40,
        fontFamily,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
      }),
    ];

    // Add metric cards
    const metricsPerRow = Math.min(config.metrics.length, 4);
    const cardWidth = 380;
    const cardHeight = 280;
    const cardGap = 40;
    const totalWidth = metricsPerRow * cardWidth + (metricsPerRow - 1) * cardGap;
    const startX = (1920 - totalWidth) / 2;

    config.metrics.forEach((metric, index) => {
      const col = index % metricsPerRow;
      const row = Math.floor(index / metricsPerRow);
      const cardX = startX + col * (cardWidth + cardGap);
      const cardY = 180 + row * (cardHeight + cardGap);
      const metricColor = metric.color || '#4ECDC4';

      metricChildren.push(
        // Card background
        Rect({
          x: cardX,
          y: cardY,
          width: cardWidth,
          height: cardHeight,
          fill: 'rgba(255, 255, 255, 0.05)',
          borderRadius: 16,
          stroke: 'rgba(255, 255, 255, 0.1)',
          strokeWidth: 1,
        }),
        // Metric label
        Text(metric.label, {
          x: cardX + cardWidth / 2,
          y: cardY + 60,
          fontSize: 22,
          fontFamily,
          color: 'rgba(255, 255, 255, 0.6)',
          textAlign: 'center',
          maxWidth: cardWidth - 40,
        }),
        // Metric value
        AnimatedNumber(metric.value, {
          x: cardX + cardWidth / 2,
          y: cardY + 160,
          fontSize: 56,
          fontFamily,
          fontWeight: 'bold',
          color: metricColor,
          textAlign: 'center',
          prefix: metric.prefix,
          suffix: metric.suffix,
          decimals: metric.value % 1 !== 0 ? 1 : 0,
        })
      );
    });

    metricsScene.addLayer({
      type: 'AbsoluteFill',
      props: {},
      children: metricChildren,
    });

    composition.addScene(metricsScene);
    currentSceneIndex++;
  }

  // Scenes: Charts
  if (hasCharts && config.charts) {
    config.charts.forEach((chartConfig, index) => {
      const startTime = sceneDuration * currentSceneIndex;
      const chartScene = new Scene(
        `chart-${index}`,
        startTime,
        startTime + sceneDuration,
        chartConfig.title
      );
      chartScene.setBackground('#0f0f23');

      chartScene.addLayer({
        type: 'AbsoluteFill',
        props: {},
        children: [
          // Background
          Rect({
            x: 0,
            y: 0,
            width: 1920,
            height: 1080,
            gradient: {
              type: 'linear',
              start: 180,
              stops: [
                { offset: 0, color: '#0f0f23' },
                { offset: 1, color: '#1a1a3e' },
              ],
            },
          }),
          // Chart
          Chart(chartConfig.type, chartConfig.data, {
            x: 160,
            y: 40,
            width: 1600,
            height: 1000,
            title: chartConfig.title,
            animated: true,
            animationDuration: sceneDuration * 0.8,
            showGrid: true,
            showLabels: true,
            showValues: true,
          }),
        ],
      });

      composition.addScene(chartScene);
      currentSceneIndex++;
    });
  }

  return composition;
}
