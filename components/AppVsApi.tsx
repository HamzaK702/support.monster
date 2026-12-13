import { Icon, type IconName } from "./Icons";

// One number on the left, the people and systems it reaches on the right.
const HUB = { x: 8, y: 57, w: 76, h: 36 };
const NODE_X = 128;

function Panel({ title, hub, nodes, label, api }: { title: string; hub: string; nodes: [IconName, string][]; label: string; api?: boolean }) {
  const ys = nodes.length === 1 ? [75] : [27, 75, 123];
  const x0 = HUB.x + HUB.w;
  return (
    <div className={api ? "vs-panel vs-api" : "vs-panel"}>
      <h3>{title}</h3>
      <svg viewBox="0 0 230 150" role="img" aria-label={label}>
        {ys.map((y) => (
          <path key={y} className="vs-line" d={`M${x0} 75C${x0 + 20} 75 ${NODE_X - 40} ${y} ${NODE_X - 20} ${y}`} />
        ))}
        <rect className="vs-hub" x={HUB.x} y={HUB.y} width={HUB.w} height={HUB.h} rx={18} />
        <text className="vs-hub-text" x={HUB.x + HUB.w / 2} y={79.5} textAnchor="middle">
          {hub}
        </text>
        {nodes.map(([icon, text], i) => (
          <g key={text}>
            <circle className="vs-node" cx={NODE_X} cy={ys[i]} r={20} />
            <Icon name={icon} size={20} x={NODE_X - 10} y={ys[i] - 10} />
            <text className="vs-label" x={NODE_X + 28} y={ys[i] + 4.5}>
              {text}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function AppVsApi() {
  return (
    <div className="versus">
      <Panel title="WhatsApp Business app" hub="One phone" nodes={[["users", "A few people"]]} label="The app: one phone, shared by a few people" />
      <Panel
        api
        title="WhatsApp Business API"
        hub="+92 number"
        nodes={[
          ["users", "Many agents"],
          ["bot", "AI agent"],
          ["database", "Your CRM"],
        ]}
        label="The API: one +92 number shared by many agents, an AI agent and your CRM"
      />
    </div>
  );
}
