import { Issue } from '@/lib/issue/issue.service';
import { postApi } from '@/lib/jira.service';
import { Sprint } from '@/lib/sprint.service';

export async function moveIssueToBacklog(
  issueId: Issue['id'],
  accessToken: string,
  cloudId: string
) {
  await postApi(`/rest/agile/1.0/backlog/issue`, {}, { issues: [issueId] }, accessToken, cloudId);
}

export async function moveIssueToSprint(
  issueId: Issue['id'],
  sprintId: Sprint['id'],
  accessToken: string,
  cloudId: string
) {
  await postApi(
    `/rest/agile/1.0/sprint/${sprintId}/issue`,
    {},
    { issues: [issueId] },
    accessToken,
    cloudId
  );
}
