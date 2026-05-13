import { useState } from "react";

type Props = {
  eventName?: string;
  year?: number;
};

export function HelloPlatziConf({
  eventName = "Platzi Conf",
  year = 2026,
}: Props) {
  const [clicked, setClicked] = useState(false);

  return (
    <section
      className="max-w-lg mx-auto text-center p-8"
      aria-labelledby="hello-heading"
    >
      <div
        className="w-3 h-3 rounded-full bg-accent mx-auto mb-6"
        aria-hidden="true"
      />
      <h1 id="hello-heading" className="text-4xl font-bold text-ink mb-3">
        Hola, {eventName} 👋
      </h1>
      <p className="text-lg text-muted mb-8">
        CDMX {year} · Skills y Subagents con Claude
      </p>
      <div className="bg-white/60 rounded-lg p-6 text-left space-y-3">
        <p className="text-sm text-muted">Este componente fue creado con:</p>
        <ul className="text-sm text-ink space-y-1" role="list">
          <li>
            → Un subagent llamado{" "}
            <code className="font-mono text-accent">frontend-builder</code>
          </li>
          <li>
            → Que cargó el skill{" "}
            <code className="font-mono text-accent">react-builder</code>
          </li>
          <li>
            → Y el skill{" "}
            <code className="font-mono text-accent">design-system</code>
          </li>
        </ul>
      </div>
      <button
        className={`mt-6 px-6 py-2.5 rounded-lg font-medium transition-colors ${
          clicked
            ? "bg-accent/20 text-accent"
            : "bg-accent text-white hover:bg-accent/90"
        }`}
        onClick={() => setClicked(true)}
        aria-label={clicked ? "Ya probado" : "Probar el componente"}
      >
        {clicked ? "Funciona 🎉" : "Probar"}
      </button>
    </section>
  );
}
