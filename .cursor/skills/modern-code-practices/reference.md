# Reference: legacy vs modern (Ninety Two E-Sports)

Short patterns aligned with Baseline 2024 and this repo’s stack.

## 1. Modal overlay (HTML / platform)

**Legacy**

```html
<div class="modal-backdrop" onclick="closeModal()">
  <div class="modal" role="dialog">
    <button onclick="closeModal()">Close</button>
    <p>Content</p>
  </div>
</div>
```

**Modern**

- Prefer `<dialog>` (with `showModal()` / `close()`) or popover APIs; pair with MWG guides (`light-dismiss-a-dialog`, `dialog`).
- In React: keep native attributes on the element; use a ref and `showModal()` in an effect or handler; trap focus via platform behavior + minimal glue.

```tsx
const dialogRef = useRef<HTMLDialogElement>(null);

function openSettings() {
  dialogRef.current?.showModal();
}

return (
  <dialog ref={dialogRef} onCancel={() => dialogRef.current?.close()}>
    <form method="dialog">
      <button type="submit">Close</button>
    </form>
    <p>Content</p>
  </dialog>
);
```

## 2. Layout spacing (CSS)

**Legacy**

```css
.card {
  margin-left: 16px;
  margin-right: 16px;
  padding-top: 12px;
  padding-bottom: 12px;
}
```

**Modern**

```css
.card {
  margin-inline: 1rem;
  padding-block: 0.75rem;
}
```

With Tailwind 4: `mx-4 py-3` or tokens from `@theme` instead of one-off pixel literals everywhere.

## 3. Async data (TypeScript)

**Legacy**

```ts
function loadPilot(id: string, cb: (err: any, data: any) => void) {
  fetch(`/api/pilots/${id}`)
    .then((r) => r.json())
    .then((data) => cb(null, data))
    .catch((err) => cb(err, null));
}
```

**Modern**

```ts
type Pilot = { id: string; name: string };

async function loadPilot(id: string): Promise<Pilot> {
  const response = await fetch(`/api/pilots/${id}`);
  if (!response.ok) {
    throw new Error(`Pilot ${id}: ${response.status}`);
  }
  return (await response.json()) as Pilot;
}
```

Use in React with `useEffect` + abort `AbortController`, or a data library only if complexity warrants it.

## 4. Python path handling (when scripts exist)

**Legacy**

```python
import os

def read_config(base):
    path = os.path.join(base, "config", "settings.json")
    f = open(path)
    return f.read()
```

**Modern**

```python
from pathlib import Path

def read_config(base: Path) -> str:
    path = base / "config" / "settings.json"
    return path.read_text(encoding="utf-8")
```
