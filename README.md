# Skills y Subagents con Claude — Workshop Material

Material del workshop de **Platzi Conf CDMX 2026** por Miguel Oceguera ([@mikeoceguera](https://linkedin.com/in/mikeoceguera)).

Un proyecto React listo para experimentar con Skills y Subagents en Claude Code.

## Prerrequisitos

Antes de empezar, asegúrate de tener instalado:

| Herramienta | Versión mínima | Cómo verificar |
| ----------- | -------------- | -------------- |
| **Node.js** | v18+ | `node -v` |
| **npm** | v9+ | `npm -v` |
| **Claude Code** | última | `claude --version` |

### Instalar Claude Code

```bash
npm install -g @anthropic-ai/claude-code
```

Necesitas una cuenta con acceso a la API de Anthropic (plan Max, Team, o API key). La primera vez que ejecutes `claude`, te pedirá autenticarte.

> **Nota:** Si usas VS Code o JetBrains, también puedes instalar la extensión de Claude Code desde el marketplace de tu IDE.

## Quick start

```bash
git clone https://github.com/mikeoceguera/workshop-platziconf2026-material
cd workshop-platziconf2026-material
npm install
```

Abre Claude Code en la raíz del proyecto:

```bash
claude
```

## Qué hay en este repo

```
.claude/
├── agents/
│   ├── frontend-builder.md       # Subagent que construye UI
│   └── code-improvement.md       # Subagent que revisa y mejora código
└── skills/
    ├── react-builder/
    │   └── SKILL.md              # Convenciones React + TypeScript
    ├── design-system/
    │   └── SKILL.md              # Tokens de diseño y reglas visuales
    └── code-review/
        └── SKILL.md              # Criterios de revisión de código

src/
└── components/
    └── HelloPlatziConf.tsx       # Componente de ejemplo

demo-output/                      # Output pre-guardado (fallback)
├── frontend-builder-output.md
├── code-improvement-output.md
└── HelloPlatziConf-improved.tsx
```

## Pruébalo tú mismo

### 1. Construir un componente con el frontend-builder

```
> build a hello platzi conf component using the frontend-builder subagent
```

### 2. Mejorar el código con el code-improvement agent

```
> review src/components/HelloPlatziConf.tsx using the code-improvement agent and apply the fixes
```

### 3. El patrón orquestador

```
> read this project, build a product card component with the frontend-builder,
  then review it with the code-improvement agent
```

## Conceptos clave

**Skills** = conocimiento especializado en archivos markdown. Claude los carga automáticamente cuando hacen match con tu tarea.

**Subagents** = Claudes independientes con su propio contexto. Ejecutan trabajo sin contaminar tu conversación principal.

**Juntos**: tu Claude principal orquesta → activa skills para conocimiento → delega ejecución a subagents.

## Las tres reglas

1. **El description manda** — si Claude no invoca el skill, el description está mal escrito
2. **Skills saben, subagents hacen** — no mezcles conocimiento con ejecución
3. **Empieza con uno** — un skill bien escrito vale más que veinte mal escritos

## Documentación

- [Skills — docs oficiales](https://code.claude.com/docs/en/skills)
- [Subagents — docs oficiales](https://code.claude.com/docs/en/sub-agents)

## Speaker

**Miguel Oceguera** — [@mikeoceguera](https://linkedin.com/in/mikeoceguera)
ACE Services Consultant @ Dynatrace · AI Consultant

---

Built for Platzi Conf CDMX 2026.
