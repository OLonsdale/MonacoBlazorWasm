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

--

## Disclaimer

This project was generated verbatim by ChatGPT 5.4 as a zip file from a single prompt.

The only change made after generation was the following:

```razor
<div class="panel output">
    <div class="output-header">
        <strong>Bound value</strong>
        <span>@(code.Length) chars</span>
    </div>
    <pre>@(code)</pre>
</div>
```

The `@code` reference was changed to `@(code)` because Razor interprets `@code` as the start of a component code block (`@code { ... }`). 

Wrapping the variable in parentheses forces Razor to treat it as an expression instead. 