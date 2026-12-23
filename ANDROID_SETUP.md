# CloudCLI Android

This repository packages the existing CloudCLI web interface as an Android app using Capacitor. The app connects to a separately deployed CloudCLI server; it does not run the Node.js agent backend inside Android.

## Architecture

- Android APK: Capacitor WebView wrapper.
- Cloud backend: existing CloudCLI Node.js server, hosted on a persistent server/container.
- AI providers: configured on the backend using the supported provider credentials and CLI installations.
- Realtime: the hosted server must support WebSocket upgrades for the app's chat, shell and plugin connections.

## Build an APK

1. Deploy this repository's CloudCLI server to a persistent host. Follow the upstream CloudCLI deployment documentation: https://cloudcli.ai/docs
2. Make sure the public server URL uses HTTPS and WebSocket connections are supported.
3. Open GitHub Actions → Build CloudCLI Android APK → Run workflow.
4. Enter the public HTTPS CloudCLI URL (for example, https://your-cloudcli-host.example).
5. Download the `cloudcli-android-debug` artifact from the completed workflow run.

## Important

- A backend URL is mandatory. A locally bundled web UI alone cannot provide agent execution, terminal access, project files or persistent sessions.
- Do not put Anthropic, OpenAI, Cursor, SSH or server credentials in the APK or in frontend environment variables. Configure provider credentials on the backend.
- Use a private, authenticated CloudCLI deployment. Do not expose shell or agent tools to the public internet without authentication and appropriate tool permissions.
- The workflow currently produces a debug APK for installation/testing. A release APK/AAB needs a signing key stored as GitHub Actions secrets and a separate signed-release workflow.
- The APK is a remote client: the backend must remain online for the app to work.
