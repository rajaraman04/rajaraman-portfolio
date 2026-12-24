export function Decision({ invoice }: { invoice: boolean }) {
  return (
    <svg
      className="decision"
      viewBox="0 0 480 260"
      role="img"
      aria-label={
        invoice
          ? "Invoice fields pass through schema and math checks. Unresolved errors go to review."
          : "PolicyPilot verifier test. The reference to page 99 is unverified because only page 8 was retrieved."
      }
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <g className="paper">
        <rect
          x="50"
          y="31"
          width="145"
          height="185"
          rx="8"
          fill="var(--panel)"
          opacity=".42"
        />
        <rect
          x="42"
          y="39"
          width="145"
          height="185"
          rx="8"
          fill="var(--panel)"
        />
        <text x="58" y="68">
          {invoice ? "Invoice" : "NIST CSF"}
        </text>
        <path d="M58 82H170" opacity=".45" />
        {[0, 1, 2].map((n) => (
          <g key={n} transform={"translate(58 " + (102 + 21 * n) + ")"}>
            <path
              d={invoice ? "M0 0h53m25 0h33" : "M0 0h" + [104, 84, 112][n]}
              stroke="var(--muted)"
              strokeWidth="3"
              opacity=".75"
            />
          </g>
        ))}
        <rect
          x="56"
          y="165"
          width="116"
          height="36"
          rx="4"
          fill="currentColor"
          fillOpacity=".09"
        />
        <text x="114" y="188" textAnchor="middle" className="mono">
          {invoice ? "TOTAL" : "PAGE 08"}
        </text>
        <g className="scanner">
          <rect
            x="46"
            y="58"
            width="137"
            height="19"
            fill="currentColor"
            opacity=".12"
            stroke="none"
          />
          <path d="M40 77H189" strokeWidth="2.5" />
        </g>
      </g>
      <path d="M187 133H285" opacity=".45" strokeDasharray="4 5" />
      <g className="packet">
        <circle cx="196" cy="133" r="10" fill="currentColor" opacity=".16" />
        <circle cx="196" cy="133" r="4" fill="currentColor" />
      </g>
      {invoice ? (
        <>
          {["Schema", "Check totals", "Review"].map((s, k) => (
            <g key={s} transform={"translate(280 " + (46 + k * 65) + ")"}>
              <g
                className={"gate gate" + k}
                color={k === 2 ? "var(--amber)" : "var(--accent)"}
              >
                {k < 2 && <path d="M76 43v22" strokeDasharray="4 3" />}
                <rect
                  x="0"
                  y="0"
                  width="152"
                  height="43"
                  rx="7"
                  fill="var(--panel)"
                />
                <rect
                  className="lit"
                  width="152"
                  height="43"
                  rx="7"
                  fill="currentColor"
                  opacity=".14"
                />
                <circle cx="19" cy="21" r="5" fill="currentColor" />
                <text x="35" y="27">
                  {s}
                </text>
              </g>
            </g>
          ))}
        </>
      ) : (
        <>
          <g className="target">
            <circle cx="350" cy="129" r="77" fill="var(--panel)" />
            <circle
              className="orbit"
              cx="350"
              cy="129"
              r="85"
              strokeDasharray="80 12 4 12 4 42"
              opacity=".65"
            />
            <text className="mono" x="350" y="110" textAnchor="middle">
              CITED
            </text>
            <text x="350" y="146" textAnchor="middle" style={{ fontSize: 27 }}>
              p. 99
            </text>
            <path d="M332 165h36" strokeDasharray="3 3" />
          </g>
          <g className="flag" color="var(--amber)">
            <rect
              x="267"
              y="176"
              width="166"
              height="39"
              rx="6"
              fill="var(--panel)"
            />
            <text x="350" y="201" textAnchor="middle" className="mono">
              UNVERIFIED
            </text>
          </g>
        </>
      )}
    </svg>
  );
}
