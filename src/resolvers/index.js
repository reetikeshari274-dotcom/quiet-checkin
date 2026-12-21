import Resolver from '@forge/resolver';
import { kvs } from '@forge/kvs';

const resolver = new Resolver();

const keyForIssue = (issueKey) => `checkin:${issueKey || 'default'}`;

resolver.define('getCheckin', async (req) => {
  const issueKey = req.payload?.issueKey;
  const saved = await kvs.get(keyForIssue(issueKey));
  return (
    saved || {
      note: '',
      question: '',
      status: 'On it',
      updatedAt: null,
    }
  );
});

resolver.define('saveCheckin', async (req) => {
  const issueKey = req.payload?.issueKey;
  const record = {
    note: (req.payload?.note || '').trim(),
    question: (req.payload?.question || '').trim(),
    status: req.payload?.status || 'On it',
    updatedAt: new Date().toISOString(),
  };
  await kvs.set(keyForIssue(issueKey), record);
  return record;
});

resolver.define('clearCheckin', async (req) => {
  const issueKey = req.payload?.issueKey;
  await kvs.delete(keyForIssue(issueKey));
  return {
    note: '',
    question: '',
    status: 'On it',
    updatedAt: null,
  };
});

export const handler = resolver.getDefinitions();