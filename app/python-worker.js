// Python runs locally in this browser worker using Pyodide.
let pyodide = null;
let isRunning = false;

async function startPython() {
  try {
    self.postMessage({type:"loading",message:"Downloading Python runtime…"});
    importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
    self.postMessage({type:"loading",message:"Loading Python engine and standard library…"});
    pyodide = await loadPyodide({
      indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
    });
    self.postMessage({type:"ready"});
  } catch (error) {
    self.postMessage({type:"init-error",message:error?.stack || error?.message || String(error)});
  }
}

self.onmessage = async (event) => {
  if (event.data?.type === "stop") {
    self.close();
    return;
  }
  if (!pyodide || event.data?.type !== "run" || isRunning) return;

  isRunning = true;
  try {
    pyodide.setStdout({batched:(text)=>self.postMessage({type:"output",stream:"stdout",text})});
    pyodide.setStderr({batched:(text)=>self.postMessage({type:"output",stream:"stderr",text})});
    await pyodide.runPythonAsync(event.data.code);
    self.postMessage({type:"finished"});
  } catch (error) {
    self.postMessage({type:"runtime-error",message:error?.stack || error?.message || String(error)});
  } finally {
    isRunning = false;
  }
};

startPython();
