#!/usr/bin/env bun

import { $ } from "bun";
import * as fs from "fs";
import * as path from "path";

interface CoverageResult {
  name: string;
  bunCoverage: string;
  vitestCoverage: string;
}

async function extractBunCoverage(dir: string): Promise<string> {
  try {
    const result =
      await $`bun test --coverage ${dir}/func.bun.test.ts 2>&1`.text();
    const match = result.match(/All files\s+\|\s+[\d.]+\s+\|\s+([\d.]+)/);
    return match ? `${match[1]}%` : "N/A";
  } catch (error) {
    return "Error";
  }
}

async function extractVitestCoverage(dir: string): Promise<string> {
  try {
    const result =
      await $`npx vitest run --coverage ${dir}/func.vitest.test.ts 2>&1`.text();
    const match = result.match(
      /func\.ts\s+\|\s+[\d.]+\s+\|\s+[\d.]+\s+\|\s+[\d.]+\s+\|\s+([\d.]+)/,
    );
    return match ? `${match[1]}%` : "N/A";
  } catch (error) {
    return "Error";
  }
}

async function collectCoverage(): Promise<CoverageResult[]> {
  const dirs = ["ternaries", "switch", "try-catch", "logical"];
  const results: CoverageResult[] = [];

  for (const dir of dirs) {
    const dirPath = path.join(process.cwd(), dir);
    if (!fs.existsSync(dirPath)) {
      continue;
    }

    console.log(`Collecting coverage for ${dir}...`);

    const bunCoverage = await extractBunCoverage(dir);
    const vitestCoverage = await extractVitestCoverage(dir);

    results.push({
      name: `./${dir}`,
      bunCoverage,
      vitestCoverage,
    });
  }

  return results;
}

function generateMarkdownTable(results: CoverageResult[]): string {
  let table = "## Coverage Comparison\n\n";
  table += "| Directory | Bun | Vitest |\n";
  table += "|-----------|-----|--------|\n";

  for (const result of results) {
    table += `| ${result.name} | ${result.bunCoverage} | ${result.vitestCoverage} |\n`;
  }

  return table;
}

async function updateReadme(table: string) {
  const readmePath = path.join(process.cwd(), "README.md");
  let content = "";

  if (fs.existsSync(readmePath)) {
    content = fs.readFileSync(readmePath, "utf-8");

    // Remove old coverage section if exists
    const startMarker = "<!-- COVERAGE-START -->";
    const endMarker = "<!-- COVERAGE-END -->";
    const startIdx = content.indexOf(startMarker);
    const endIdx = content.indexOf(endMarker);

    if (startIdx !== -1 && endIdx !== -1) {
      content =
        content.substring(0, startIdx) +
        startMarker +
        "\n" +
        table +
        "\n" +
        content.substring(endIdx);
    } else {
      // Add markers and table at the end
      content +=
        "\n\n<!-- COVERAGE-START -->\n" + table + "\n<!-- COVERAGE-END -->\n";
    }
  } else {
    content = "# Bun Coverage Issues\n\n";
    content +=
      "This repository demonstrates coverage measurement issues in Bun.\n\n";
    content +=
      "<!-- COVERAGE-START -->\n" + table + "\n<!-- COVERAGE-END -->\n";
  }

  fs.writeFileSync(readmePath, content);
  console.log("README.md updated successfully!");
}

async function main() {
  console.log("Collecting coverage data...\n");
  const results = await collectCoverage();

  console.log("\nResults:");
  console.table(results);

  const table = generateMarkdownTable(results);
  await updateReadme(table);

  console.log("\nGenerated table:");
  console.log(table);
}

main().catch(console.error);
