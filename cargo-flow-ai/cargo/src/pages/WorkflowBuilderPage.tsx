import React, { useCallback, useMemo, useState } from 'react';
import {
  addEdge,
  Background,
  Controls,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
  type Node,
  type NodeTypes,
} from '@xyflow/react';
import { Play, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { LogisticsWorkflowNode } from '@/components/LogisticsWorkflowNode';
import { useApp } from '@/context/AppContext';
import { workflowService } from '@/services/workflowService';
import type { WorkflowNodeCategory, WorkflowNodeData } from '@/types/logistics';

const NODE_TYPES: NodeTypes = {
  logisticsNode: LogisticsWorkflowNode,
};

const NODE_TEMPLATES: {
  category: WorkflowNodeCategory;
  label: string;
  subtitle: string;
  endpointOrModel: string;
}[] = [
  { category: 'trigger', label: 'Document received', subtitle: 'Webhook / File upload', endpointOrModel: 'POST /webhooks/ingest' },
  { category: 'ai', label: 'AI extraction', subtitle: 'OCR + Schema mapping', endpointOrModel: 'Python OCR + LLM' },
  { category: 'validation', label: 'Validation', subtitle: 'Field & total rules', endpointOrModel: 'rules-engine-logistics' },
  { category: 'approval', label: 'Approval', subtitle: 'Operator review', endpointOrModel: 'Ops approval queue' },
  { category: 'database', label: 'Database update', subtitle: 'PostgreSQL sync', endpointOrModel: 'pg://cargoflow/docs' },
  { category: 'notification', label: 'Notification', subtitle: 'Email & alerts', endpointOrModel: 'SMTP / Webhook' },
];

export const WorkflowBuilderPage: React.FC = () => {
  const { addToast, addActivityLog } = useApp();

  const initialGraph = useMemo(() => workflowService.getGraph(), []);
  const [nodes, setNodes, onNodesChange] = useNodesState<Node<WorkflowNodeData>>(
    initialGraph.nodes
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(initialGraph.edges);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    initialGraph.nodes[0]?.id || ''
  );
  const [addCategory, setAddCategory] = useState<WorkflowNodeCategory>('ai');
  const [isTesting, setIsTesting] = useState(false);
  const [testLog, setTestLog] = useState<string[]>([]);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || null,
    [nodes, selectedNodeId]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({ ...connection }, eds));
    },
    [setEdges]
  );

  const handleSaveWorkflow = () => {
    workflowService.saveGraph(nodes, edges);
    addToast({
      title: 'Workflow saved',
      description: `${nodes.length} nodes stored in demo workspace.`,
      variant: 'success',
    });
  };

  const handleResetDefault = () => {
    const reset = workflowService.resetGraph();
    setNodes(reset.nodes);
    setEdges(reset.edges);
    setSelectedNodeId(reset.nodes[0]?.id || '');
    setTestLog([]);
    addToast({
      title: 'Workflow reset',
      description: 'Restored default 6-step logistics workflow.',
      variant: 'info',
    });
  };

  const handleAddNode = () => {
    const tpl =
      NODE_TEMPLATES.find((t) => t.category === addCategory) || NODE_TEMPLATES[1];
    const id = `n-${Date.now()}`;
    const newNode: Node<WorkflowNodeData> = {
      id,
      type: 'logisticsNode',
      position: {
        x: 160 + (nodes.length % 3) * 70,
        y: 90 + (nodes.length % 3) * 50,
      },
      data: {
        label: tpl.label,
        subtitle: tpl.subtitle,
        category: tpl.category,
        configSummary: `Configuration for ${tpl.label}`,
        endpointOrModel: tpl.endpointOrModel,
        timeoutSec: 15,
        enabled: true,
        executionState: 'idle',
      },
    };
    setNodes((nds) => [...nds, newNode]);
    setSelectedNodeId(id);
  };

  const handleDeleteSelected = () => {
    if (!selectedNode) return;
    const idToRemove = selectedNode.id;
    setNodes((nds) => nds.filter((n) => n.id !== idToRemove));
    setEdges((eds) =>
      eds.filter((e) => e.source !== idToRemove && e.target !== idToRemove)
    );
    setSelectedNodeId('');
  };

  const updateSelectedNodeData = (patch: Partial<WorkflowNodeData>) => {
    if (!selectedNode) return;
    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNode.id
          ? { ...node, data: { ...node.data, ...patch } }
          : node
      )
    );
  };

  const handleTestWorkflow = async () => {
    if (isTesting || nodes.length === 0) return;
    setIsTesting(true);
    setTestLog(['Running demo simulation (INV-2026-8841)...']);

    setNodes((nds) =>
      nds.map((n) => ({ ...n, data: { ...n.data, executionState: 'idle' } }))
    );

    const targets = new Set(edges.map((e) => e.target));
    const roots = nodes.filter((n) => !targets.has(n.id));
    const queue = roots.length > 0 ? [...roots] : [nodes[0]];
    const visited = new Set<string>();
    const ordered: Node<WorkflowNodeData>[] = [];

    while (queue.length > 0) {
      const current = queue.shift()!;
      if (visited.has(current.id)) continue;
      visited.add(current.id);
      ordered.push(current);
      const outgoing = edges
        .filter((e) => e.source === current.id)
        .map((e) => nodes.find((n) => n.id === e.target))
        .filter((n): n is Node<WorkflowNodeData> => Boolean(n));
      queue.push(...outgoing);
    }

    for (const n of nodes) {
      if (!visited.has(n.id)) ordered.push(n);
    }

    for (const step of ordered) {
      if (!step.data.enabled) {
        setTestLog((prev) => [...prev, `Skipped: ${step.data.label}`]);
        continue;
      }

      setNodes((nds) =>
        nds.map((n) =>
          n.id === step.id
            ? { ...n, data: { ...n.data, executionState: 'running' } }
            : n
        )
      );
      setTestLog((prev) => [...prev, `Executed: ${step.data.label}`]);
      await new Promise((resolve) => setTimeout(resolve, 350));

      setNodes((nds) =>
        nds.map((n) =>
          n.id === step.id
            ? { ...n, data: { ...n.data, executionState: 'completed' } }
            : n
        )
      );
    }

    setTestLog((prev) => [...prev, 'Simulation complete.']);
    addActivityLog({
      workflowName: 'Logistics Workflow (Builder Test)',
      trigger: 'Manual Simulation',
      reference: 'INV-2026-8841 / SF-1001',
      status: 'Success',
      duration: `${(ordered.length * 0.35).toFixed(1)}s`,
    });
    addToast({
      title: 'Workflow test completed',
      description: 'Logged demo execution in Activity.',
      variant: 'success',
    });
    setIsTesting(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Workflow Builder
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Connect document intake, extraction, validation, and notification steps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white p-1">
            <select
              aria-label="Node type"
              value={addCategory}
              onChange={(e) => setAddCategory(e.target.value as WorkflowNodeCategory)}
              className="bg-transparent px-2 py-1 text-xs text-slate-800 focus:outline-none"
            >
              {NODE_TEMPLATES.map((t) => (
                <option key={t.category} value={t.category}>
                  {t.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAddNode}
              className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-emerald-700 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add node</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleSaveWorkflow}
            className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save</span>
          </button>

          <button
            type="button"
            onClick={handleResetDefault}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            disabled={isTesting}
            onClick={handleTestWorkflow}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{isTesting ? 'Running...' : 'Test workflow'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-8 h-[520px] rounded-lg border border-sky-200 bg-gradient-to-br from-sky-50/50 to-emerald-50/40 overflow-hidden">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            fitView
            fitViewOptions={{ padding: 0.2 }}
          >
            <Background gap={20} size={1} color="#CBD5E1" />
            <Controls />
          </ReactFlow>
        </div>

        <aside className="xl:col-span-4 flex flex-col gap-5">
          <div className="rounded-lg border border-slate-200 bg-white p-5 flex-1">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h2 className="text-xs font-semibold text-slate-900">Step configuration</h2>
              {selectedNode && (
                <button
                  type="button"
                  onClick={handleDeleteSelected}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              )}
            </div>

            {selectedNode ? (
              <div className="mt-4 space-y-3.5">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">
                    Label
                  </label>
                  <input
                    type="text"
                    value={selectedNode.data.label}
                    onChange={(e) => updateSelectedNodeData({ label: e.target.value })}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={selectedNode.data.subtitle}
                    onChange={(e) => updateSelectedNodeData({ subtitle: e.target.value })}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">
                    Handler / Model
                  </label>
                  <input
                    type="text"
                    value={selectedNode.data.endpointOrModel || ''}
                    onChange={(e) =>
                      updateSelectedNodeData({ endpointOrModel: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={selectedNode.data.configSummary}
                    onChange={(e) =>
                      updateSelectedNodeData({ configSummary: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-600 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-medium text-slate-800">Status</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateSelectedNodeData({ enabled: !selectedNode.data.enabled })
                    }
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      selectedNode.data.enabled
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-slate-100 text-slate-600'
                    }`}
                  >
                    {selectedNode.data.enabled ? 'Active' : 'Disabled'}
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-6 text-center text-xs text-slate-500">
                Select a node to edit its configuration.
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="text-xs font-semibold text-slate-900 mb-2">Test output</h3>
            <div className="h-32 overflow-y-auto rounded border border-emerald-200 bg-emerald-50/40 p-2.5 font-mono text-[11px] text-slate-700 space-y-1">
              {testLog.length === 0 ? (
                <p className="text-slate-500">Click &quot;Test workflow&quot; to simulate step execution.</p>
              ) : (
                testLog.map((line, i) => <p key={i}>{line}</p>)
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
