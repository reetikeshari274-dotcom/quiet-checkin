import React, { useEffect, useState } from 'react';
import { invoke, view } from '@forge/bridge';
import ForgeReconciler, {
  Text,
  TextArea,
  Textfield,
  Label,
  Button,
  Stack,
  Inline,
  SectionMessage,
  Badge,
} from '@forge/react';

const STATUS_OPTIONS = ['On it', 'Need a hand', 'Blocked', 'Done'];

const STATUS_APPEARANCE = {
  'On it': 'inprogress',
  'Need a hand': 'moved',
  Blocked: 'removed',
  Done: 'added',
};

const App = () => {
  const [issueKey, setIssueKey] = useState('');
  const [note, setNote] = useState('');
  const [question, setQuestion] = useState('');
  const [status, setStatus] = useState('On it');
  const [updatedAt, setUpdatedAt] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    const load = async () => {
      const ctx = await view.getContext();
      const key = ctx?.extension?.issue?.key || 'QCID-1';
      setIssueKey(key);

      const data = await invoke('getCheckin', { issueKey: key });
      setNote(data.note || '');
      setQuestion(data.question || '');
      setStatus(data.status || 'On it');
      setUpdatedAt(data.updatedAt || null);
    };
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSavedNotice('');
    try {
      const saved = await invoke('saveCheckin', {
        issueKey,
        note,
        question,
        status,
      });
      setUpdatedAt(saved.updatedAt);
      setSavedNotice('Saved quietly for this issue.');
    } finally {
      setSaving(false);
    }
  };

  const handleClear = async () => {
    setSaving(true);
    setSavedNotice('');
    try {
      const cleared = await invoke('clearCheckin', { issueKey });
      setNote(cleared.note);
      setQuestion(cleared.question);
      setStatus(cleared.status);
      setUpdatedAt(null);
      setSavedNotice('Cleared.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack space="space.150">
      <Inline space="space.100" alignBlock="center">
        <Text weight="bold">Quiet Check-In</Text>
        <Badge appearance={STATUS_APPEARANCE[status] || 'default'}>{status}</Badge>
      </Inline>

      <Inline space="space.100">
        {STATUS_OPTIONS.map((opt) => (
          <Button
            key={opt}
            appearance={status === opt ? 'primary' : 'default'}
            onClick={() => setStatus(opt)}
          >
            {opt}
          </Button>
        ))}
      </Inline>

      <Stack space="space.050">
        <Label labelFor="quiet-note">What changed since last time?</Label>
        <TextArea
          id="quiet-note"
          placeholder="One plain-English line so the next person doesn't have to ask..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </Stack>

      <Stack space="space.050">
        <Label labelFor="quiet-question">Open question waiting on a human</Label>
        <Textfield
          id="quiet-question"
          placeholder="Optional: what decision or reply is blocking this?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
      </Stack>

      <Inline space="space.100" alignBlock="center">
        <Button appearance="primary" isDisabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save check-in'}
        </Button>
        <Button appearance="subtle" isDisabled={saving} onClick={handleClear}>
          Clear
        </Button>
        {updatedAt && (
          <Text>Updated: {new Date(updatedAt).toLocaleString()}</Text>
        )}
      </Inline>

      {savedNotice && (
        <SectionMessage appearance="confirmation">
          <Text>{savedNotice}</Text>
        </SectionMessage>
      )}
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);