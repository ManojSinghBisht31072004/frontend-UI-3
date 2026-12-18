import { INITIAL_WORKFLOW_EDGES, INITIAL_WORKFLOW_NODES } from '@/data/mockData';
import { readStorage, writeStorage } from '@/services/storage';
import type { WorkflowNodeData } from '@/types/logistics';
import type { Edge, Node } from '@xyflow/react';

const NODES_KEY = 'workflow_nodes';
const EDGES_KEY = 'workflow_edges';

export const workflowService = {
  getGraph(): { nodes: Node<WorkflowNodeData>[]; edges: Edge[] } {
    return {
      nodes: readStorage<Node<WorkflowNodeData>[]>(NODES_KEY, INITIAL_WORKFLOW_NODES),
      edges: readStorage<Edge[]>(EDGES_KEY, INITIAL_WORKFLOW_EDGES),
    };
  },

  saveGraph(nodes: Node<WorkflowNodeData>[], edges: Edge[]): void {
    const cleanNodes = nodes.map((node) => ({
      ...node,
      data: { ...node.data, executionState: 'idle' as const },
    }));
    writeStorage(NODES_KEY, cleanNodes);
    writeStorage(EDGES_KEY, edges);
  },

  resetGraph(): { nodes: Node<WorkflowNodeData>[]; edges: Edge[] } {
    writeStorage(NODES_KEY, INITIAL_WORKFLOW_NODES);
    writeStorage(EDGES_KEY, INITIAL_WORKFLOW_EDGES);
    return {
      nodes: INITIAL_WORKFLOW_NODES,
      edges: INITIAL_WORKFLOW_EDGES,
    };
  },
};
