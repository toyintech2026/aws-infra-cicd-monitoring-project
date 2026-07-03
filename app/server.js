const http = require("http");

const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || "local";
const APP_VERSION = process.env.APP_VERSION || "1.0.0";

const server = http.createServer((req, res) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);

  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      status: "healthy",
      environment: APP_ENV,
      version: APP_VERSION,
      message: "Application is running successfully"
    }));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>AWS DevOps Project</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #0f172a;
            color: white;
            text-align: center;
            padding-top: 80px;
          }
          .card {
            background: #1e293b;
            padding: 40px;
            border-radius: 12px;
            display: inline-block;
            max-width: 650px;
          }
          .tag {
            color: #38bdf8;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>AWS Infrastructure Automation Project</h1>
          <p>This application will be deployed using AWS, Docker, Terraform, CI/CD, and monitoring tools.</p>
          <p><span class="tag">Environment:</span> ${APP_ENV}</p>
          <p><span class="tag">Version:</span> ${APP_VERSION}</p>
          <p>Health check available at <strong>/health</strong></p>
        </div>
      </body>
    </html>
  `);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Application running on port ${PORT}`);
  console.log(`Environment: ${APP_ENV}`);
  console.log(`Version: ${APP_VERSION}`);
});
