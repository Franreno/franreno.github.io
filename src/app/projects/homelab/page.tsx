import type { Metadata } from 'next';
import { Chapter, Code, Flow, NextProject, ProjectHeader, Stats, Table } from '@/components/projects/Kit';
import { Figure } from '@/components/viz/Charts';

export const metadata: Metadata = {
  title: 'Homelab · Francisco Nogueira',
  description: 'One Proxmox box running DNS, a VPN gateway, an AI agent, monitoring and small apps.',
};

function Topology() {
  const lan: Array<[string, string]> = [
    ['Pi-hole', 'DNS + ad blocking'],
    ['Hermes', 'AI agent'],
    ['PostgreSQL', 'shared database'],
    ['Kairos · Mneme', 'my apps'],
    ['Uptime Kuma', 'monitoring'],
    ['Minecraft', 'very important'],
  ];
  return (
    <div className="diagram">
      <svg viewBox="0 0 760 390" role="img" aria-label="Network topology: a router connects to the Proxmox host. The LAN bridge carries the services. An isolated bridge carries a browser workspace whose traffic leaves only through a VPN gateway. Tailscale gives remote access.">
        <defs>
          <linearGradient id="d-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* clouds */}
        {[
          [90, 'Internet'],
          [650, 'ProtonVPN'],
        ].map(([x, t]) => (
          <g key={t as string} transform={`translate(${x} 34)`}>
            <path d="M-46 16 a 18 18 0 0 1 8 -32 a 26 26 0 0 1 48 -4 a 20 20 0 0 1 34 18 a 16 16 0 0 1 -6 18 Z" className="d-box" />
            <text className="d-title" x="0" y="8" textAnchor="middle">{t as string}</text>
          </g>
        ))}
        <rect className="d-box" x="300" y="16" width="160" height="40" rx="8" />
        <rect className="d-gloss" x="301" y="17" width="158" height="16" rx="7" />
        <text className="d-title" x="380" y="41" textAnchor="middle">Home router</text>
        <path className="d-line" d="M136 40 H 300" />

        {/* host */}
        <rect className="d-zone" x="24" y="86" width="712" height="230" rx="12" />
        <text className="d-pixel" x="40" y="108">PROXMOX HOST · I5 · 32 GB · 500 GB SSD</text>
        <path className="d-line" d="M380 56 V 124" />

        {/* LAN bridge */}
        <rect x="40" y="124" width="680" height="8" rx="4" fill="var(--s1)" />
        <text className="d-mono" x="716" y="146" textAnchor="end">LAN bridge</text>
        {lan.map(([t, s], i) => {
          const x = 44 + i * 112;
          return (
            <g key={t}>
              <path className="d-line aqua" d={`M${x + 50} 132 V 158`} />
              <rect className="d-box" x={x} y="158" width="100" height="50" rx="7" />
              <rect className="d-gloss" x={x + 1} y="159" width="98" height="18" rx="6" />
              <text className="d-title" x={x + 50} y="180" textAnchor="middle" style={{ fontSize: 12 }}>{t}</text>
              <text className="d-mono" x={x + 50} y="196" textAnchor="middle" style={{ fontSize: 9.5 }}>{s}</text>
            </g>
          );
        })}

        {/* VPN side */}
        <rect x="40" y="290" width="440" height="8" rx="4" fill="var(--s3)" />
        <text className="d-mono" x="476" y="284" textAnchor="end">isolated VPN bridge</text>
        <rect className="d-box" x="560" y="226" width="150" height="56" rx="7" />
        <text className="d-title" x="635" y="250" textAnchor="middle">VPN gateway</text>
        <text className="d-mono" x="635" y="268" textAnchor="middle">WireGuard + NAT</text>
        <path className="d-line violet" d="M480 294 H 600 V 282" />
        <path className="d-line aqua" d="M680 226 V 132" />
        <path className="d-line violet d-flowing" d="M690 226 C 740 160, 740 70, 700 50" />
        <text className="d-mono" x="744" y="140" textAnchor="end" transform="rotate(90 744 140)">tunnel</text>
        <rect className="d-box" x="200" y="230" width="170" height="50" rx="7" />
        <text className="d-title" x="285" y="252" textAnchor="middle">Kasm Workspaces</text>
        <text className="d-mono" x="285" y="269" textAnchor="middle">browser in a box</text>
        <path className="d-line violet" d="M285 280 V 290" />

        {/* remote */}
        <rect className="d-box" x="40" y="336" width="220" height="44" rx="22" />
        <text className="d-title" x="150" y="363" textAnchor="middle">My laptop + phone, anywhere</text>
        <path className="d-line leaf d-flowing" d="M260 358 C 330 358, 340 316, 380 316" />
        <text className="d-mono" x="300" y="378">Tailscale subnet router</text>
      </svg>
    </div>
  );
}

export default function HomelabPage() {
  return (
    <>
      <ProjectHeader
        label="Project · Infrastructure · Since 2025"
        title="Homelab"
        lede="One old gaming laptop runs everything: DNS, a VPN gateway, an AI agent, monitoring, my small apps and, of course, a Minecraft server. Remote access goes through Tailscale, and every service has real HTTPS."
        chips={['Proxmox', 'WireGuard', 'Tailscale', 'Pi-hole', 'Uptime Kuma']}
        status="Up"
      />

      <Stats
        items={[
          ['1', 'Lenovo Legion, i5, 32 GB'],
          ['2', 'networks: LAN and VPN-only'],
          ['~10', 'VMs and containers'],
          ['100%', 'services on HTTPS'],
        ]}
      />

      <Chapter n="01" title="The map">
        <Figure title="Topology" caption="Two bridges on one host. The workspace on the VPN bridge has no other way out than the tunnel.">
          <Topology />
        </Figure>
      </Chapter>

      <Chapter n="02" title="From a name to a padlock">
        <Flow
          steps={[
            { title: 'Ask', text: 'A device asks Pi-hole for a service name.', tone: 'aqua' },
            { title: 'Resolve', text: 'Pi-hole answers from local records. Private names never reach public DNS.', tone: 'leaf' },
            { title: 'Connect', text: 'The service presents a wildcard certificate, so the browser shows a real padlock.', tone: 'violet' },
            { title: 'Remote', text: 'Away from home, Tailscale routes the subnet and sends DNS to Pi-hole.', tone: 'amber' },
          ]}
        />
      </Chapter>

      <Chapter n="03" title="Rules">
        <ul>
          <li><strong>A kill switch by design.</strong> The workspace bridge has no route to the internet except the WireGuard tunnel. If the tunnel drops, it goes offline.</li>
          <li><strong>The agent gets an API, not a database.</strong> Hermes talks to apps through scoped tokens and cannot reach PostgreSQL on the network.</li>
          <li><strong>Every service is documented</strong> with its address, DNS record, certificate path and a smoke test.</li>
          <li><strong>One runbook per change.</strong> A new VM or service follows the same steps every time.</li>
        </ul>
      </Chapter>

      <Chapter n="04" title="Adding a service">
        <div className="grid-2">
          <Table
            head={['Step', 'What']}
            rows={[
              ['1', 'Pick the next free address from the allocation table'],
              ['2', 'Add the local DNS record in Pi-hole'],
              ['3', 'Install the wildcard certificate and reload'],
              ['4', 'Check that Tailscale reaches it'],
              ['5', 'Run the smoke test'],
              ['6', 'Write it down in the wiki'],
            ]}
          />
          <Code title="SMOKE_TEST.SH">{`# 1. DNS answers from Pi-hole
dig +short newapp.home.example

# 2. HTTPS works, certificate is valid
curl -I https://newapp.home.example

# 3. Certificate dates and name
openssl s_client \\
  -connect newapp.home.example:443 \\
  -servername newapp.home.example \\
  </dev/null 2>/dev/null \\
  | openssl x509 -noout -dates -subject`}</Code>
        </div>
      </Chapter>

      <Chapter n="05" title="Next">
        <Table
          head={['Phase', 'Goal']}
          rows={[
            ['Backups', 'Nightly snapshots off the box, with a tested restore'],
            ['Alerts', 'Uptime Kuma sends alerts to Hermes, which tells me on Telegram'],
            ['Metrics', 'Prometheus and Grafana for the host and each service'],
            ['Agents', 'More Hermes skills, each with its own scoped token'],
          ]}
        />
      </Chapter>

      <NextProject href="/projects/kairos" title="Kairos" />
    </>
  );
}
