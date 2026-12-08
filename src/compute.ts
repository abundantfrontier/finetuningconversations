import hw from './config/hardware.json';
import type { Method } from './rating';

export type GpuId = keyof typeof hw.gpus;
export const GPU_IDS = Object.keys(hw.gpus) as GpuId[];

export interface Hardware {
  kind: 'cpu' | 'gpu';
  cores: number;
  ramGB: number;
  gpu: GpuId;
  gpus: number;
}

/** Sustained training speed in TFLOPS. */
export function tflops(h: Hardware): number {
  if (h.kind === 'cpu') return Math.max(1, h.cores) * hw.cpuTflopsPerCore;
  const n = Math.max(1, h.gpus);
  return hw.gpus[h.gpu].tflops * (1 + (n - 1) * hw.multiGpuEfficiency);
}

/** Seconds to train `tokens` tokens for `epochs` passes. */
export function trainSeconds(tokens: number, epochs: number, paramsB: number, method: Method, h: Hardware): number {
  const flops = epochs * tokens * hw.flopsPerParamPerToken[method] * paramsB * 1e9;
  return flops / (tflops(h) * 1e12);
}

/** How many conversations of `tokensPerConv` fit in `hours`. */
export function capacity(hours: number, tokensPerConv: number, epochs: number, paramsB: number, method: Method, h: Hardware): number {
  const perConv = trainSeconds(Math.max(1, tokensPerConv), Math.max(0.1, epochs), paramsB, method, h);
  return perConv > 0 ? Math.floor((hours * 3600) / perConv) : 0;
}

export type MemoryFit = { status: 'fits' | 'qlora' | 'no'; needGB: number; haveGB: number };

/** Can the model (and its training state) fit in memory? Activations are not counted. */
export function memoryFit(paramsB: number, method: Method, h: Hardware): MemoryFit {
  const haveGB = h.kind === 'cpu' ? h.ramGB : hw.gpus[h.gpu].vramGB * Math.max(1, h.gpus);
  const b = hw.bytesPerParam;
  const perParam = method === 'full' ? b.full : h.kind === 'cpu' ? b.loraCpu : b.loraGpu;
  const needGB = paramsB * perParam;
  if (needGB <= haveGB) return { status: 'fits', needGB, haveGB };
  if (method === 'lora' && h.kind === 'gpu' && paramsB * b.qloraGpu <= haveGB) {
    return { status: 'qlora', needGB: paramsB * b.qloraGpu, haveGB };
  }
  return { status: 'no', needGB, haveGB };
}

/** Free disk needed for model files, exports and checkpoints. */
export function diskFit(paramsB: number, method: Method, freeGB: number): { fits: boolean; needGB: number; haveGB: number } {
  const needGB = paramsB * hw.diskBytesPerParam[method] + hw.diskOverheadGB;
  return { fits: needGB <= freeGB, needGB, haveGB: freeGB };
}

export const DEFAULT_TOKENS_PER_CONVERSATION = hw.defaultTokensPerConversation;
