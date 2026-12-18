import type {
  ActivityLog,
  ChatMessage,
  LogisticsDocument,
  Shipment,
} from '@/types/logistics';

interface AssistantContext {
  shipments: Shipment[];
  documents: LogisticsDocument[];
  logs: ActivityLog[];
}

export const SUGGESTED_ASSISTANT_PROMPTS = [
  'Which shipments have missing documents?',
  'Show invoices waiting for approval.',
  'Which shipments are delayed?',
  "Summarize today's logistics activity.",
  'Find shipments with document mismatches.',
];

export const assistantService = {
  async ask(query: string, ctx: AssistantContext): Promise<ChatMessage> {
    await new Promise((resolve) => setTimeout(resolve, 420));

    const q = query.toLowerCase();
    let content = '';
    const highlights: { label: string; value: string; route?: string }[] = [];

    const missingDocShipments = ctx.shipments.filter(
      (s) =>
        s.linkedDocumentIds.length === 0 ||
        s.exceptions.some((e) => e.toLowerCase().includes('missing') || e.toLowerCase().includes('pending'))
    );

    const pendingInvoices = ctx.documents.filter(
      (d) =>
        d.documentType === 'Commercial Invoice' &&
        (d.validationStatus === 'Needs Review' || d.validationStatus === 'Validated')
    );

    const delayedShipments = ctx.shipments.filter(
      (s) => s.status === 'Delayed' || s.status === 'Customs Hold'
    );

    const mismatchDocs = ctx.documents.filter((d) =>
      d.fields.some((f) => f.status === 'warning' || f.status === 'missing')
    );

    if (q.includes('missing')) {
      content =
        missingDocShipments.length > 0
          ? `Found ${missingDocShipments.length} shipments with missing or pending shipping documentation in the demo dataset:\n\n` +
            missingDocShipments
              .map(
                (s) =>
                  `• ${s.reference} (${s.customer}, ${s.originCode} → ${s.destinationCode}): ${
                    s.exceptions[0] || 'No linked shipping documents uploaded yet'
                  }`
              )
              .join('\n')
          : 'All active shipments currently have complete documentation.';
      highlights.push(
        { label: 'Shipments Flagged', value: `${missingDocShipments.length}`, route: '/shipments' },
        { label: 'Upload Document', value: 'Open Processor', route: '/documents' }
      );
    } else if (q.includes('invoice') && (q.includes('approval') || q.includes('waiting'))) {
      content =
        pendingInvoices.length > 0
          ? `There are ${pendingInvoices.length} commercial invoices awaiting approval:\n\n` +
            pendingInvoices
              .map((doc) => {
                const amt = doc.fields.find((f) => f.key === 'totalAmount')?.value || '—';
                const curr = doc.fields.find((f) => f.key === 'currency')?.value || '';
                const ref = doc.fields.find((f) => f.key === 'shipmentReference')?.value || '—';
                return `• ${doc.fileName} (Ref: ${ref}) — ${curr} ${amt} · Confidence ${doc.overallConfidence}%`;
              })
              .join('\n')
          : 'All commercial invoices have already been approved or resolved.';
      highlights.push(
        { label: 'Invoices Pending', value: `${pendingInvoices.length}`, route: '/documents' },
        { label: 'Review Queue', value: 'Documents Page', route: '/documents' }
      );
    } else if (q.includes('delay') || q.includes('hold')) {
      content =
        delayedShipments.length > 0
          ? `Currently ${delayedShipments.length} shipments are experiencing delays or customs holds:\n\n` +
            delayedShipments
              .map(
                (s) =>
                  `• ${s.reference} (${s.customer}) — Status: ${s.status} · ETA ${s.estimatedDelivery} · ${
                    s.exceptions[0] || 'Carrier schedule alert'
                  }`
              )
              .join('\n')
          : 'No delayed or held shipments detected.';
      highlights.push(
        { label: 'Delayed / Hold', value: `${delayedShipments.length}`, route: '/shipments' }
      );
    } else if (q.includes('mismatch') || q.includes('discrepancy') || q.includes('variance')) {
      content =
        mismatchDocs.length > 0
          ? `Detected ${mismatchDocs.length} documents with field mismatches or missing values:\n\n` +
            mismatchDocs
              .map((d) => {
                const flagged = d.fields.filter(
                  (f) => f.status === 'warning' || f.status === 'missing'
                );
                return `• ${d.fileName}: ${flagged
                  .map((f) => `${f.label} (${f.note || f.status})`)
                  .join('; ')}`;
              })
              .join('\n')
          : 'Zero document mismatches found across processed records.';
      highlights.push(
        { label: 'Flagged Docs', value: `${mismatchDocs.length}`, route: '/documents' }
      );
    } else {
      const successCount = ctx.logs.filter((l) => l.status === 'Success').length;
      const failedCount = ctx.logs.filter((l) => l.status === 'Failed').length;
      const pendingCount = ctx.logs.filter((l) => l.status === 'Pending').length;
      content = `Demo Operations Summary:\n\n• Active Shipments Tracked: ${ctx.shipments.length} sample shipments (${delayedShipments.length} delayed or on customs hold)\n• Documents in Workspace: ${ctx.documents.length} (${pendingInvoices.length} invoices awaiting review)\n• Workflow Runs Logged: ${ctx.logs.length} total (${successCount} succeeded, ${pendingCount} pending review, ${failedCount} failed)\n\nNote: Responses are generated by the local demo assistant using sample workspace records.`;
      highlights.push(
        { label: 'Overview', value: 'View Metrics', route: '/overview' },
        { label: 'Activity Logs', value: `${ctx.logs.length} Runs`, route: '/activity' }
      );
    }

    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      highlights,
    };
  },
};
