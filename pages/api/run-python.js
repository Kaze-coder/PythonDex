import { spawn } from "child_process";
import fs from "fs/promises";
import os from "os";
import path from "path";
import crypto from "crypto";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "256kb",
    },
  },
};

function sanitizeFilename(name) {
  const base = path.basename(String(name || "main.py")).replace(/[^a-zA-Z0-9_.-]/g, "_");
  return base.endsWith(".py") ? base : `${base}.py`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { code, files, entryFile, stdin = "" } = req.body || {};

  let fileEntries = [];
  if (Array.isArray(files) && files.length > 0) {
    fileEntries = files.map((f) => ({
      name: sanitizeFilename(f.name),
      content: typeof f.content === "string" ? f.content : "",
    }));
  } else if (typeof code === "string") {
    fileEntries = [{ name: sanitizeFilename(entryFile || "main.py"), content: code }];
  } else if (code && typeof code === "object") {
    fileEntries = Object.entries(code).map(([name, content]) => ({
      name: sanitizeFilename(name),
      content: typeof content === "string" ? content : "",
    }));
  }

  if (fileEntries.length === 0) {
    return res.status(400).json({ error: "No Python code provided" });
  }

  const targetEntry = entryFile
    ? sanitizeFilename(entryFile)
    : fileEntries.find((f) => f.name === "main.py")?.name || fileEntries[fileEntries.length - 1].name;

  const tmpDir = path.join(os.tmpdir(), `codedex-py-${crypto.randomUUID()}`);

  try {
    await fs.mkdir(tmpDir, { recursive: true });
    await Promise.all(
      fileEntries.map((f) => fs.writeFile(path.join(tmpDir, f.name), f.content, "utf8"))
    );

    const pythonBin = process.env.PYTHON_BIN || "python";

    const result = await new Promise((resolve) => {
      const child = spawn(pythonBin, ["-u", targetEntry], {
        cwd: tmpDir,
        env: {
          ...process.env,
          PYTHONIOENCODING: "utf-8",
          PYTHONUTF8: "1",
        },
        windowsHide: true,
      });

      let stdout = "";
      let stderr = "";
      let timedOut = false;
      const MAX_OUTPUT = 64 * 1024;

      const timer = setTimeout(() => {
        timedOut = true;
        try {
          child.kill("SIGKILL");
        } catch {}
      }, 5000);

      child.stdout.on("data", (chunk) => {
        if (stdout.length < MAX_OUTPUT) {
          stdout += chunk.toString("utf8");
        }
      });

      child.stderr.on("data", (chunk) => {
        if (stderr.length < MAX_OUTPUT) {
          stderr += chunk.toString("utf8");
        }
      });

      child.on("error", (err) => {
        clearTimeout(timer);
        resolve({
          stdout: "",
          stderr: `Failed to start Python (${pythonBin}): ${err.message}`,
          exitCode: 1,
          timedOut: false,
        });
      });

      child.on("close", (exitCode) => {
        clearTimeout(timer);
        resolve({
          stdout: stdout.slice(0, MAX_OUTPUT),
          stderr: stderr.slice(0, MAX_OUTPUT),
          exitCode: exitCode ?? (timedOut ? 124 : 0),
          timedOut,
        });
      });

      if (typeof stdin === "string" && stdin.length > 0) {
        const normalized = stdin.endsWith("\n") ? stdin : `${stdin}\n`;
        child.stdin.write(normalized);
      }
      child.stdin.end();
    });

    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({
      stdout: "",
      stderr: err?.message || "Internal execution error",
      exitCode: 1,
      timedOut: false,
    });
  } finally {
    fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}
