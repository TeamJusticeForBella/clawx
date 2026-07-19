import { describe, expect, it, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { Agents } from '@/pages/Agents';
import { TooltipProvider } from '@/components/ui/tooltip';

const { agentsState, gatewayState } = vi.hoisted(() => ({
  agentsState: {
    agents: [
      {
        id: 'main',
        name: 'Main Agent',
        isDefault: true,
        modelDisplay: 'Claude 3.5 Sonnet',
        inheritedModel: true,
        workspace: '~/.openclaw/workspace',
        agentDir: '~/.openclaw/agents/main/agent',
        mainSessionKey: 'agent:main:main',
        channelTypes: [],
      },
      {
        id: 'coding',
        name: 'Coding Assistant',
        isDefault: false,
        modelDisplay: 'GPT-4o',
        inheritedModel: false,
        workspace: '~/.openclaw/workspace-coding',
        agentDir: '~/.openclaw/agents/coding/agent',
        mainSessionKey: 'agent:coding:main',
        channelTypes: [],
      },
    ] as Array<Record<string, unknown>>,
    loading: false,
    error: null as string | null,
    fetchAgents: vi.fn(),
    createAgent: vi.fn(),
    deleteAgent: vi.fn(),
  },
  gatewayState: {
    status: { state: 'running', port: 18789 },
  },
}));

vi.mock('@/stores/agents', () => ({
  useAgentsStore: (selector: (state: typeof agentsState) => unknown) => {
    if (typeof selector === 'function') {
      return selector(agentsState);
    }
    return agentsState;
  },
}));

vi.mock('@/stores/gateway', () => ({
  useGatewayStore: (selector: (state: typeof gatewayState) => unknown) => {
    if (typeof selector === 'function') {
      return selector(gatewayState);
    }
    return gatewayState;
  },
}));

vi.mock('@/lib/host-api', () => ({
  hostApiFetch: vi.fn().mockResolvedValue({ success: true, channels: [] }),
}));

vi.mock('@/lib/api-client', () => ({
  invokeIpc: vi.fn(),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => {
      if (key === 'deleteAgent') return 'Delete Agent';
      if (key === 'settings') return 'Settings';
      if (key === 'common:actions.close') return 'Close';
      return key;
    },
  }),
}));

describe('Agents Page Accessibility', () => {
  it('renders Delete Agent and Settings buttons with appropriate aria-labels and tooltips', async () => {
    await act(async () => {
      render(
        <TooltipProvider>
          <Agents />
        </TooltipProvider>
      );
    });

    // Delete Agent button for non-default agent (Coding Assistant) should have proper aria-label
    const deleteButton = screen.getByLabelText('Delete Agent');
    expect(deleteButton).toBeInTheDocument();
    expect(deleteButton).toHaveClass('focus-visible:opacity-100');

    // Settings buttons for both agents
    const settingsButtons = screen.getAllByLabelText('Settings');
    expect(settingsButtons.length).toBe(2);

    // The second settings button (non-default agent) should be hidden by default but show on focus-visible
    expect(settingsButtons[1]).toHaveClass('focus-visible:opacity-100');
  });
});
