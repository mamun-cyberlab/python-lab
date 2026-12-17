// Runs Python locally in a browser Web Worker using Pyodide.
// User code is not sent to a Mamun Cyber Lab server.
let pyodide;

async function startPython() {
  try {
    importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
    pyodide = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
    });
    self.postMessage({ type: "ready" });
  } catch (error) {
    self.postMessage({ type: "init-error", message: error.message || String(error) });
  }
}

self.onmessage = async (event) => {
  if (!pyodide || event.data?.type !== "run") return;

  try {
    // Capture print() output explicitly and return it to the app.
    // This avoids relying on browser/worker stdout buffering.
    const wrappedCode =
      "import sys as __mcl_sys, io as __mcl_io\\n" +
      "__mcl_capture = __mcl_io.StringIO()\\n" +
      "__mcl_previous_stdout = __mcl_sys.stdout\\n" +
      "__mcl_sys.stdout = __mcl_capture\\n" +
      "try:\\n" +
      "    exec(compile(" + JSON.stringify(event.data.code) + ", '<mamun-cyber-lab>', 'exec'), globals())\\n" +
      "finally:\\n" +
      "    __mcl_sys.stdout = __mcl_previous_stdout\\n" +
      "__mcl_capture.getvalue()";

    const output = await pyodide.runPythonAsync(wrappedCode);
    if (output) self.postMessage({ type: "output", stream: "stdout", text: output });
    self.postMessage({ type: "finished" });
  } catch (error) {
    self.postMessage({ type: "runtime-error", message: error.message || String(error) });
  }
};

startPython();
