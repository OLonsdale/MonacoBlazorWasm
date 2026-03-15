const editors = new Map();
let monacoReady;

function ensureMonaco() {
    if (monacoReady) {
        return monacoReady;
    }

    monacoReady = new Promise((resolve, reject) => {
        if (window.monaco?.editor) {
            resolve(window.monaco);
            return;
        }

        if (!window.require) {
            reject(new Error("Monaco loader not found."));
            return;
        }

        window.require.config({
            paths: {
                vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs"
            }
        });

        window.require(["vs/editor/editor.main"], () => resolve(window.monaco), reject);
    });

    return monacoReady;
}

function getEntry(editorId) {
    const entry = editors.get(editorId);

    if (!entry) {
        throw new Error(`Editor '${editorId}' was not found.`);
    }

    return entry;
}

export async function createEditor(element, editorId, options, dotNetReference) {
    const monaco = await ensureMonaco();

    const model = monaco.editor.createModel(options.value ?? "", options.language ?? "plaintext");
    const editor = monaco.editor.create(element, {
        model,
        theme: options.theme ?? "vs-dark",
        readOnly: options.readOnly ?? false,
        automaticLayout: true,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        fontSize: 14,
        tabSize: 4,
        insertSpaces: true,
        wordWrap: "on",
        roundedSelection: false,
        renderWhitespace: "selection",
        padding: { top: 12, bottom: 12 }
    });

    const subscription = editor.onDidChangeModelContent(() => {
        const entry = editors.get(editorId);

        if (!entry || entry.suppressNotify) {
            return;
        }

        const value = editor.getValue();
        dotNetReference.invokeMethodAsync("HandleValueChanged", value);
    });

    editors.set(editorId, {
        editor,
        model,
        subscription,
        dotNetReference,
        suppressNotify: false
    });
}

export function getValue(editorId) {
    return getEntry(editorId).editor.getValue();
}

export function setValue(editorId, value) {
    const entry = getEntry(editorId);
    const nextValue = value ?? "";

    if (entry.editor.getValue() === nextValue) {
        return;
    }

    entry.suppressNotify = true;
    entry.editor.setValue(nextValue);
    entry.suppressNotify = false;
}

export async function setLanguage(editorId, language) {
    const monaco = await ensureMonaco();
    const entry = getEntry(editorId);
    monaco.editor.setModelLanguage(entry.model, language ?? "plaintext");
}

export async function setTheme(editorId, theme) {
    const monaco = await ensureMonaco();
    monaco.editor.setTheme(theme ?? "vs-dark");
}

export function setReadOnly(editorId, readOnly) {
    getEntry(editorId).editor.updateOptions({ readOnly: !!readOnly });
}

export function focus(editorId) {
    getEntry(editorId).editor.focus();
}

export function layout(editorId) {
    getEntry(editorId).editor.layout();
}

export function selectAll(editorId) {
    const entry = getEntry(editorId);
    const model = entry.editor.getModel();
    const lastLine = model.getLineCount();
    const lastColumn = model.getLineMaxColumn(lastLine);

    entry.editor.setSelection({
        startLineNumber: 1,
        startColumn: 1,
        endLineNumber: lastLine,
        endColumn: lastColumn
    });
}

export function disposeEditor(editorId) {
    const entry = editors.get(editorId);

    if (!entry) {
        return;
    }

    entry.subscription.dispose();
    entry.editor.dispose();
    entry.model.dispose();
    editors.delete(editorId);
}
