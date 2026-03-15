# MonacoBlazorWasm

Standalone Blazor WebAssembly app targeting .NET 10 with a production-ready Monaco editor wrapper.

## Run

```bash
dotnet restore MonacoBlazorWasm.slnx
dotnet run --project MonacoBlazorWasm/MonacoBlazorWasm.csproj
```

## What it includes

- `MonacoEditor.razor` bindable component
- JS module wrapper with safe init/dispose
- Two-way binding via `@bind-Value`
- Runtime language, theme, read-only, and value updates
- Public methods for focus, layout, get/set value, and selection
- Clean standalone WASM structure with a single project
