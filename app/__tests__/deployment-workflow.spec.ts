/**
 * Checks that every step of the GitHub workflows that talks to Azure Static Web Apps passes the
 * deployment token of the website. Without it, Azure rejects the step, e.g. when it deletes the
 * preview environment of a closed pull request.
 *
 * @module
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'

/**
 * Folder of the GitHub workflows of the repository.
 */
const WORKFLOW_DIRECTORY = resolve(import.meta.dirname, '../../.github/workflows')

/**
 * File names of all GitHub workflows of the repository.
 */
const WORKFLOW_FILES = readdirSync(WORKFLOW_DIRECTORY).filter((name) => /\.ya?ml$/.test(name))

/**
 * Name of the GitHub action that deploys to Azure Static Web Apps and deletes preview environments.
 */
const AZURE_STATIC_WEB_APPS_ACTION = 'Azure/static-web-apps-deploy'

/**
 * Input of {@link AZURE_STATIC_WEB_APPS_ACTION} that takes the deployment token.
 */
const DEPLOYMENT_TOKEN_INPUT = 'azure_static_web_apps_api_token'

/**
 * Step of a job in a GitHub workflow, as far as the test needs it.
 */
interface WorkflowStep {
  /** Name of the step. */
  name?: string
  /** Action that the step runs, e.g. `Azure/static-web-apps-deploy@v1`. */
  uses?: string
  /** Inputs of the action. */
  with?: Record<string, unknown>
}

/**
 * GitHub workflow, as far as the test needs it.
 */
interface Workflow {
  /** Jobs of the workflow by their IDs. */
  jobs: Record<string, { steps?: WorkflowStep[] }>
}

/**
 * Finds the steps of a workflow that run the Azure Static Web Apps action without the deployment
 * token.
 *
 * @param fileName - File name of the workflow in {@link WORKFLOW_DIRECTORY}.
 * @returns Job IDs and names of the steps without the token, e.g. `close_pull_request_job: Close`.
 */
function findAzureStepsWithoutToken(fileName: string): string[] {
  const workflow = parse(readFileSync(join(WORKFLOW_DIRECTORY, fileName), 'utf8')) as Workflow
  return Object.entries(workflow.jobs).flatMap(([jobId, job]) =>
    (job.steps ?? [])
      .filter((step) => step.uses?.startsWith(`${AZURE_STATIC_WEB_APPS_ACTION}@`))
      .filter((step) => !step.with?.[DEPLOYMENT_TOKEN_INPUT])
      .map((step) => `${jobId}: ${step.name}`),
  )
}

describe('GitHub workflows', () => {
  it.each(WORKFLOW_FILES)('%s passes the deployment token to Azure Static Web Apps', (fileName) => {
    expect(findAzureStepsWithoutToken(fileName)).toEqual([])
  })
})
