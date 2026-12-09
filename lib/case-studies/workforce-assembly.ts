export type Kind =
  | "call"
  | "data"
  | "api"
  | "valid"
  | "route"
  | "msg"
  | "error";
export type Point = [number, number];
export type Step = { label: string; kind: Kind };
export type AssemblyNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  kind: Kind;
  description: string;
  steps?: Step[];
};
export type Group = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  inner?: boolean;
};
export type Edge = {
  id: string;
  from: string;
  to: string;
  points: Point[];
  error?: boolean;
  animate?: boolean;
};
export const WIDTH = 2280,
  HEIGHT = 2950;
export const groups: Group[] = [];
export const nodes: AssemblyNode[] = [];
export const edges: Edge[] = [];
function group(
  id: string,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  inner = false,
) {
  groups.push({ id, x, y, w, h, title, inner });
}
function node(
  id: string,
  x: number,
  y: number,
  w: number,
  title: string,
  kind: Kind,
  description: string,
  steps?: Step[],
) {
  const n = {
    id,
    x,
    y,
    w,
    h: steps ? 116 : 48,
    title,
    kind,
    description,
    steps,
  };
  nodes.push(n);
  return n;
}
const s = (label: string, kind: Kind): Step => ({ label, kind });
const left = (n: AssemblyNode): Point => [n.x, n.y + n.h / 2];
const right = (n: AssemblyNode): Point => [n.x + n.w, n.y + n.h / 2];
const top = (n: AssemblyNode): Point => [n.x + n.w / 2, n.y];
const bottom = (n: AssemblyNode): Point => [n.x + n.w / 2, n.y + n.h];
function edge(
  a: AssemblyNode,
  b: AssemblyNode,
  points: Point[],
  error = false,
  animate = false,
) {
  edges.push({
    id: `${a.id}-${b.id}`,
    from: a.id,
    to: b.id,
    points,
    error,
    animate,
  });
}
function connect(a: AssemblyNode, b: AssemblyNode, animate = false) {
  const p = right(a),
    q = left(b),
    m = (p[0] + q[0]) / 2;
  edge(a, b, [p, [m, p[1]], [m, q[1]], q], false, animate);
}
function chain(a: AssemblyNode[]) {
  a.slice(0, -1).forEach((n, i) => connect(n, a[i + 1], i % 3 === 0));
}
function err(n: AssemblyNode, title: string) {
  const w = Math.min(190, n.w);
  const e = node(
    `${n.id}-error`,
    n.x + (n.w - w) / 2,
    n.y + n.h + 30,
    w,
    title,
    "error",
    "Publish component-specific failure diagnostics.",
  );
  edge(n, e, [bottom(n), top(e)], true);
  return e;
}
group("main", 16, 40, 2248, 280, "Main process");
const main = [
  node("start", 36, 145, 110, "Start", "call", "Integration launch."),
  node(
    "initialize",
    186,
    111,
    250,
    "Initialize",
    "call",
    "Load configuration and validate the template attachment reference.",
    [s("Properties", "call"), s("Validate", "valid"), s("Log", "msg")],
  ),
  node(
    "template",
    476,
    145,
    155,
    "Read template",
    "call",
    "Invoke local template processing.",
  ),
  node(
    "template-validate",
    671,
    111,
    180,
    "Template validation",
    "valid",
    "Verify required template header.",
    [s("Validate row", "valid")],
  ),
  node(
    "auth",
    891,
    145,
    160,
    "Authenticate",
    "api",
    "Invoke bearer token retrieval.",
  ),
  node(
    "locations",
    1091,
    145,
    165,
    "Get locations",
    "api",
    "Retrieve reference data.",
  ),
  node(
    "build",
    1296,
    145,
    160,
    "Build import",
    "call",
    "Consume DIS documents and create import.",
  ),
  node(
    "file-validate",
    1496,
    111,
    180,
    "File validation",
    "valid",
    "Validate length and file format.",
    [s("Validate file", "valid")],
  ),
  node(
    "import",
    1716,
    145,
    190,
    "Import users",
    "api",
    "Invoke multipart file submission.",
  ),
  node("finish", 1946, 145, 160, "Finish", "call", "Invoke completion."),
];
chain(main);
err(main[1], "Initialization error");
err(main[3], "Template error");
err(main[7], "File error");
group("templates", 16, 345, 1480, 280, "Get headers & defaults from template");
const template = [
  node(
    "template-in",
    36,
    450,
    160,
    "Template entry",
    "call",
    "Local template entry.",
  ),
  node(
    "attachment",
    236,
    416,
    265,
    "Read attachment",
    "data",
    "Retrieve configured spreadsheet attachment.",
    [s("Extract file", "data"), s("Set message", "call")],
  ),
  node(
    "convert",
    541,
    416,
    245,
    "Convert template",
    "data",
    "Decode and convert spreadsheet to CSV.",
    [s("Decode", "data"), s("Excel to CSV", "data")],
  ),
  node(
    "defaults",
    826,
    416,
    255,
    "Extract defaults",
    "data",
    "Read header and default-value rows.",
    [s("Read lines", "data"), s("Log", "msg")],
  ),
  node(
    "template-ready",
    1121,
    450,
    270,
    "Report template ready",
    "msg",
    "Publish template extraction status.",
  ),
];
chain(template);
err(template[1], "Attachment error");
err(template[2], "Conversion error");
err(template[3], "Read error");
group("dis", 16, 650, 2248, 850, "Get DIS data & create Excel file");
group("documents", 200, 710, 330, 735, "DIS event documents", true);
const build = node(
  "build-in",
  36,
  930,
  125,
  "Build import",
  "call",
  "Enter import generation.",
);
const docs = node(
  "docs",
  235,
  765,
  260,
  "Get event documents",
  "call",
  "Retrieve workforce documents initialized by DIS.",
);
const iter = node(
  "iterate",
  235,
  855,
  260,
  "Document iterator",
  "route",
  "Iterate over selected event documents.",
);
const load = node(
  "load",
  235,
  945,
  260,
  "Load document",
  "data",
  "Load the workforce document into the processing message.",
  [s("Set message", "data")],
);
err(load, "Document error");
edge(
  build,
  docs,
  [right(build), [180, right(build)[1]], [180, left(docs)[1]], left(docs)],
  false,
  true,
);
edge(docs, iter, [bottom(docs), top(iter)], false, true);
edge(iter, load, [bottom(iter), top(load)], false, true);
const route = node(
  "process-route",
  570,
  980,
  190,
  "Process document",
  "route",
  "Route to record counting and transformation.",
);
connect(load, route, true);
group("count", 815, 710, 700, 240, "Record counting", true);
const count = node(
  "count-records",
  845,
  755,
  260,
  "Count workers",
  "call",
  "Determine number of source records.",
  [s("Count rows", "data")],
);
const countMsg = node(
  "count-msg",
  1160,
  789,
  310,
  "Report workforce count",
  "msg",
  "Publish the source count.",
);
connect(count, countMsg);
const countErr = node(
  "count-error",
  1160,
  885,
  250,
  "Count error",
  "error",
  "Report counting failure.",
);
edge(count, countErr, [bottom(count), [975, 909], left(countErr)], true);
edge(
  route,
  count,
  [right(route), [790, right(route)[1]], [790, left(count)[1]], left(count)],
  false,
  true,
);
group(
  "transform",
  815,
  975,
  1425,
  505,
  "Transformation & import generation",
  true,
);
const transform = node(
  "transform-data",
  845,
  1030,
  285,
  "Transform report data",
  "data",
  "Reconcile locations and rooms, validate employees and transform records.",
  [s("Java matching", "data"), s("XSLT to CSV", "data")],
);
err(transform, "Transformation error");
edge(
  route,
  transform,
  [
    right(route),
    [790, right(route)[1]],
    [790, left(transform)[1]],
    left(transform),
  ],
  false,
  true,
);
const notify = node(
  "notifications",
  1170,
  1030,
  205,
  "Send notifications",
  "route",
  "Publish conditional warnings and record counts, then continue.",
);
connect(transform, notify, true);
const msgs = [
  node(
    "missing-location",
    1460,
    1010,
    250,
    "Missing locations",
    "msg",
    "Report unresolved associations.",
  ),
  node(
    "excluded",
    1460,
    1078,
    250,
    "Excluded records",
    "msg",
    "Report missing required fields.",
  ),
  node(
    "ready",
    1460,
    1146,
    250,
    "Ready for import",
    "msg",
    "Report prepared record count.",
  ),
];
msgs.forEach((n, i) =>
  edge(notify, n, [
    right(notify),
    [1395 + i * 15, right(notify)[1]],
    [1395 + i * 15, left(n)[1]],
    left(n),
  ]),
);
const excel = node(
  "excel",
  1830,
  1250,
  370,
  "Create Excel file",
  "data",
  "Generate and retain the spreadsheet artifact.",
  [s("CSV to Excel", "data"), s("Store file", "data"), s("Log", "msg")],
);
edge(
  notify,
  excel,
  [
    bottom(notify),
    [1272.5, 1320],
    [1780, 1320],
    [1780, left(excel)[1]],
    left(excel),
  ],
  false,
  true,
);
err(excel, "Excel error");
group("rest", 16, 1510, 2248, 1210, "Destination REST API");
group(
  "requests",
  36,
  1560,
  1740,
  1130,
  "Operation-specific request & response flows",
  true,
);
function apiRow(
  id: string,
  y: number,
  title: string,
  entry: string,
  request: string,
  steps: Step[],
  response?: string,
  responseSteps?: Step[],
) {
  group(id, 56, y, 1700, 320, title, true);
  const a = node(
    `${id}-in`,
    76,
    y + 114,
    155,
    entry,
    "call",
    "Local operation entry.",
  );
  const b = node(
    `${id}-request`,
    275,
    y + 80,
    400,
    request,
    "api",
    "Prepare operation-specific request properties, payload and headers.",
    steps,
  );
  const c = node(
    `${id}-sync`,
    725,
    y + 80,
    285,
    "Synchronous mediation",
    "api",
    "Invoke the shared REST executor and wait for a response.",
    [s("Local call", "call"), s("Await response", "api")],
  );
  chain([a, b, c]);
  err(b, "Request error");
  err(c, "API error");
  const m = node(
    `${id}-status`,
    1460,
    y + 114,
    265,
    "Report operation status",
    "msg",
    "Publish API delivery status.",
  );
  if (response && responseSteps) {
    const d = node(
      `${id}-response`,
      1060,
      y + 80,
      350,
      response,
      "data",
      "Process operation response.",
      responseSteps,
    );
    connect(c, d, true);
    connect(d, m, true);
    err(d, "Response error");
  } else connect(c, m, true);
}
apiRow(
  "token",
  1595,
  "Fetch authentication token",
  "Get token",
  "Authorization request",
  [s("Properties", "call"), s("JSON body", "data"), s("Headers", "api")],
  "Authorization response",
  [s("Prepare token", "api")],
);
apiRow(
  "reference",
  1950,
  "Get locations & rooms",
  "Get locations",
  "Reference request",
  [s("Properties", "call"), s("JSON body", "data"), s("Headers", "api")],
  "Reference response",
  [s("Build index", "data"), s("Properties", "call"), s("Log", "msg")],
);
apiRow(
  "people",
  2305,
  "Import employees as users",
  "Import users",
  "Multipart/form-data request",
  [
    s("Properties", "call"),
    s("Binary file", "data"),
    s("Part headers", "api"),
    s("Auth headers", "api"),
  ],
);
group("shared", 1800, 1950, 440, 300, "Shared REST execution", true);
const exec = node(
  "execute",
  1830,
  2010,
  380,
  "Execute request",
  "call",
  "Shared local API entry point invoked by all three operation flows.",
);
const http = node(
  "http",
  1830,
  2100,
  380,
  "HTTP transport",
  "api",
  "Execute JSON or multipart/form-data requests.",
  [s("REST request", "api")],
);
edge(exec, http, [bottom(exec), top(http)], false, true);
group("complete", 16, 2745, 740, 115, "Complete integration");
const finish = node(
  "finish-in",
  36,
  2795,
  220,
  "Finish integration",
  "call",
  "Finalize integration execution.",
);
const done = node(
  "done",
  310,
  2795,
  400,
  "Send completion message",
  "msg",
  "Publish completion status.",
);
connect(finish, done, true);
group("global", 790, 2745, 850, 115, "Global error handler");
const fail = node(
  "global-error",
  810,
  2795,
  250,
  "Global error handler",
  "error",
  "Handle unexpected execution failures.",
);
const report = node(
  "global-msg",
  1110,
  2795,
  490,
  "Send critical error message",
  "msg",
  "Publish centralized failure diagnostics.",
);
connect(fail, report);
