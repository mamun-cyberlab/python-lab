// Runs Python locally in a browser Web Worker using Pyodide.
// User code is not sent to a Mamun Cyber Lab server.
let pyodide;

async function startPython() {
  try {
    importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
    pyodide = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
    });
    pyodide.setStdout({ batched: (text) => self.postMessage({ type: "output", stream: "stdout", text }) });
    pyodide.setStderr({ batched: (text) => self.postMessage({ type: "output", stream: "stderr", text }) });
    self.postMessage({ type: "ready" });
  } catch (error) {
    self.postMessage({ type: "init-error", message: error.message || String(error) });
  }
}

self.onmessage = async (event) => {
  if (!pyodide) return;
  if (event.data?.type !== "run") return;
  try {
    await pyodide.runPythonAsync(event.data.code);
    self.postMessage({ type: "finished" });
  } catch (error) {
    self.postMessage({ type: "runtime-error", message: error.message || String(error) });
  }
};

startPython();
