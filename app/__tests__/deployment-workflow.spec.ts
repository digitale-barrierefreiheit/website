/**
 * Checks that every step of the GitHub workflows that talks to Azure Static Web Apps authenticates
 * with the OpenID Connect ID token of GitHub, which the deployment authorization policy "GitHub" of
 * the static web app requires. Without it, Azure rejects the step, e.g. when it deletes the preview
 * environment of a closed pull request.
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
 * Input of {@link AZURE_STATIC_WEB_APPS_ACTION} that takes the ID token of GitHub.
 */
const GITHUB_ID_TOKEN_INPUT = 'github_id_token'

/**
 * Permissions of the `GITHUB_TOKEN` in a workflow or job: a shortcut such as `write-all`, or the
 * access level by scope, e.g. `{ 'id-token': 'write' }`.
 */
type WorkflowPermissions = string | Record<string, string>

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
 * Job of a GitHub workflow, as far as the test needs it.
 */
interface WorkflowJob {
  /** Permissions of the job, which replace those of the workflow. */
  permissions?: WorkflowPermissions
  /** Steps of the job. */
  steps?: WorkflowStep[]
}

/**
 * GitHub workflow, as far as the test needs it.
 */
interface Workflow {
  /** Permissions of all jobs that set none of their own. */
  permissions?: WorkflowPermissions
  /** Jobs of the workflow by their IDs. */
  jobs: Record<string, WorkflowJob>
}

/**
 * Tells whether permissions allow a job to request an ID token of GitHub.
 *
 * @param permissions - Permissions of the job, or `undefined` if neither the job nor the workflow
 *   sets any.
 * @returns `true` if the job may request an ID token.
 */
function allowsIdToken(permissions: WorkflowPermissions | undefined): boolean {
  return typeof permissions === 'string'
    ? permissions === 'write-all'
    : permissions?.['id-token'] === 'write'
}

/**
 * Lists what a step of the Azure Static Web Apps action lacks to authenticate with the ID token of
 * GitHub.
 *
 * @param step - Step that runs the action.
 * @param permissions - Permissions of the job of the step.
 * @returns The missing input and permission, e.g. `input github_id_token`, or none.
 */
function findMissingAuthentication(
  step: WorkflowStep,
  permissions: WorkflowPermissions | undefined,
): string[] {
  const missing: string[] = []
  if (!step.with?.[GITHUB_ID_TOKEN_INPUT]) {
    missing.push(`input ${GITHUB_ID_TOKEN_INPUT}`)
  }
  if (!allowsIdToken(permissions)) {
    missing.push('permission id-token: write')
  }
  return missing
}

/**
 * Finds the steps of a workflow that run the Azure Static Web Apps action without the ID token of
 * GitHub, or in a job that may not request one.
 *
 * @param fileName - File name of the workflow in {@link WORKFLOW_DIRECTORY}.
 * @returns Job IDs and names of the steps with what they lack, e.g.
 *   `close_pull_request_job: Close Pull Request (input github_id_token)`.
 */
function findUnauthenticatedAzureSteps(fileName: string): string[] {
  const workflow = parse(readFileSync(join(WORKFLOW_DIRECTORY, fileName), 'utf8')) as Workflow
  return Object.entries(workflow.jobs).flatMap(([jobId, job]) =>
    (job.steps ?? [])
      .filter((step) => step.uses?.startsWith(`${AZURE_STATIC_WEB_APPS_ACTION}@`))
      .flatMap((step) =>
        findMissingAuthentication(step, job.permissions ?? workflow.permissions).map(
          (missing) => `${jobId}: ${step.name} (${missing})`,
        ),
      ),
  )
}

describe('GitHub workflows', () => {
  it.each(WORKFLOW_FILES)(
    '%s authenticates every step at Azure Static Web Apps with the ID token of GitHub',
    (fileName) => {
      expect(findUnauthenticatedAzureSteps(fileName)).toEqual([])
    },
  )
})
