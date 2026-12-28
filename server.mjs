// Saeed Shadkam AI help center — static page + local MCP server.
// Structure follows TensorPass's official examples/web-components (Apache-2.0):
// one Node server serves index.html and a stateless Streamable HTTP MCP endpoint at /api/mcp,
// one MCP server + transport per request. Tool logic lives in data.mjs.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { searchFaq, getServices, getProjects, getProfile } from './data.mjs';

const PORT = Number(process.env.PORT ?? 7108);

export const TOOLS = [
  {
    name: 'search_faq',
    description:
      'Search Saeed Shadkam\u2019s FAQ (Persian and English) about his AI services, projects, stack, location and how to start a project. Always search before answering a visitor question.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Visitor question or keywords, in Persian or English.' },
        limit: { type: 'number', description: 'Max results (default 5).' },
      },
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'get_services',
    description: 'List the AI/software services Saeed offers, in English and Persian.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'get_projects',
    description: 'List Saeed\u2019s projects (Persian TTS pipeline, character-level language model, bank prediction) with stack.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'get_profile',
    description: 'Get Saeed\u2019s profile: title, location, freelance start, skills and GitHub.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
  },
];

function callTool(name, args = {}) {
  switch (name) {
    case 'search_faq':
      return searchFaq(args.query ?? '', Math.min(Math.max(Number(args.limit) || 5, 1), 10));
    case 'get_services':
      return getServices();
    case 'get_projects':
      return getProjects();
    case 'get_profile':
      return getProfile();
    default:
      return null;
  }
}

function helpCenterServer() {
  const server = new Server(
    { name: 'saeed-shadkam-help-center', version: '0.1.0' },
    { capabilities: { tools: {} } },
  );
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    const result = callTool(params.name, params.arguments ?? {});
    if (result === null) {
      return { isError: true, content: [{ type: 'text', text: `Unknown tool ${params.name}` }] };
    }
    return { content: [{ type: 'text', text: JSON.stringify(result) }] };
  });
  return server;
}

async function handleMcp(request, response) {
  const server = helpCenterServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  response.on('close', () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(request, response);
}

async function handlePage(response) {
  const page = await readFile(new URL('./index.html', import.meta.url));
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page);
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const handled = pathname === '/api/mcp' ? handleMcp(request, response) : handlePage(response);
  handled.catch((error) => {
    console.error(error);
    if (!response.headersSent) response.writeHead(500).end();
  });
}).listen(PORT, () => console.log(`Saeed AI help center on http://localhost:${PORT} (MCP at /api/mcp)`));
