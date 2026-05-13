# Demo prompts

Los prompts exactos para el demo en vivo. Practica estos de principio a fin antes del workshop.

---

## Demo 1 — Construir los agentes (slide 7)

**Primero, muestra la estructura de archivos:**

```bash
ls -la .claude/agents/ .claude/skills/*/
```

**Prompt para crear el componente:**

```
build a hello platzi conf greeting component using the frontend-builder subagent
```

**Qué pasa:**
1. Claude detecta el subagent `frontend-builder`
2. El subagent arranca con los skills `react-builder` y `design-system` precargados
3. Crea `src/components/HelloPlatziConf.tsx`
4. Corre `npm run build` para verificar
5. Regresa un resumen limpio

**Mientras corre, di:**
> "Noten — no le dije qué tech usar. El skill sabe.
> No le dije que validara. El subagent lo hace solo.
> Y todo pasa en un contexto aislado — mi conversación principal queda limpia."

---

## Demo 2 — Usar los agentes (slide 8)

**Prompt para mejorar el código:**

```
review src/components/HelloPlatziConf.tsx using the code-improvement agent and apply the fixes
```

**Qué pasa:**
1. Claude detecta el subagent `code-improvement`
2. El subagent lee el archivo, lo analiza
3. Encuentra issues de accesibilidad, best practices, UX
4. Aplica las correcciones directamente
5. Corre el build para verificar

**Mientras corre, di:**
> "Un segundo agente, mismo repo, mismo código.
> Pero su propio contexto — no sabe lo que hizo el primero,
> no le importa. Lee el código como está y lo mejora."

---

## Plan B — Si algo falla

Si la demo falla, abre los archivos en `demo-output/`:

```bash
cat demo-output/frontend-builder-output.md
cat demo-output/code-improvement-output.md
```

Di: "Esto es lo que normalmente produce. El resultado está pre-guardado para que vean exactamente qué pasa."

Muestra el diff entre el componente original y el mejorado:

```bash
diff src/components/HelloPlatziConf.tsx demo-output/HelloPlatziConf-improved.tsx
```
