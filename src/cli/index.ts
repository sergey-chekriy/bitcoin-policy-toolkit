import { readFileSync } from 'node:fs';
import { Command } from 'commander';
import { z } from 'zod';
import { analyzePackage, analyzeTransaction } from '../lib/index.js';

const program = new Command();
const json = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const print = (value: unknown) => console.log(JSON.stringify(value, null, 2));

const txSchema = z.object({
  rawTx: z.string().optional(),
  psbt: z.string().optional(),
  weight: z.number().optional(),
  vsize: z.number().optional(),
  feeSat: z.number().optional(),
  outputValuesSat: z.array(z.number()).optional(),
  inputValuesSat: z.array(z.number()).optional(),
  inputCount: z.number().optional(),
  outputCount: z.number().optional(),
  hasWitness: z.boolean().optional(),
  signalsRbf: z.boolean().optional()
});

const packageSchema = z.object({ transactions: z.array(txSchema) });

program
  .name('btcpolicy')
  .description('Bitcoin relay/policy, mempool safety and fee-bumping analysis toolkit')
  .version('0.1.0');

program
  .command('tx <file>')
  .description('Analyze one transaction from JSON fixture')
  .action(file => print(analyzeTransaction(txSchema.parse(json(file)))));

program
  .command('package <file>')
  .description('Analyze transaction package from JSON fixture')
  .action(file => print(analyzePackage(packageSchema.parse(json(file)))));

program.parse();