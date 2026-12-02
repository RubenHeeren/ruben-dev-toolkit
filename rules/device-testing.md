# Device testing

How an agent tests a change itself before the user sees it. A project's own docs hold its values:
app ids, script names, local URLs and test accounts. The method lives here.

## Order

1. Run the unit and integration tests.
2. Build every target the change touches.
3. Run the app and click through the change on each platform a machine can reach.
4. Stop everything you started. See "Clean up".
5. Report what you verified and where, such as "save and reload work in headless Chromium at 1920
   and 390 wide". The user's checklist holds only what is left.

When a platform is not covered here or in the project's docs, do not guess the method. Say so, test
what you can, and leave the rest on the checklist.

## Test data

- Create any test data or test users the check needs, locally or on a test environment.
- Put back what you changed in existing records, and say what the test touched.
- Never touch production data.
- Register throwaway accounts with `@example.invalid`, so no real person gets an email.
- A save can trigger outside work, such as an email, a payment or a publish. Check what a save
  reaches before you click it.
- Ask before bulk deletes, resets, or changes to settings and accounts that others use.

## Clean up

- Note what is running before you start anything, and leave that running.
- Stop each server, app, emulator, simulator and browser you started. Check that its port is free.
- Say in the report what you stopped.

## Web apps

Run Playwright headless. Set it up in a venv in the session's scratchpad:

```
python -m venv pw
pw/bin/python -m pip install playwright
pw/bin/python -m playwright install chromium
```

On Windows the interpreter is `pw\Scripts\python`.

- Start the app in the background and wait for its port:
  `curl --retry 30 --retry-delay 2 --retry-connrefused <url>`.
- Find fields with `get_by_label` and buttons with `get_by_role`.
- Assert with `expect(...)`, so a check waits for the page to render.
- Collect `console` errors and fail on any.
- Check desktop at 1920 x 1080 and phone at 390 x 844. At phone width,
  `document.documentElement.scrollWidth` must stay at or under 390.
- Take full-page screenshots and look at them. Some layout bugs only show there.
- Write each check as a named pass or fail, and report the list.

## Android

Use the project's own run script when it has one. Then drive the app with adb:

| Step | Command |
|---|---|
| List devices | `adb devices` |
| Start the app | `adb shell monkey -p <app id> 1` |
| Find coordinates | `adb shell uiautomator dump /sdcard/ui.xml` then `adb pull /sdcard/ui.xml` |
| Tap | `adb shell input tap <x> <y>` |
| Type | `adb shell input text "<text>"`, with `%s` for a space |
| Screenshot | `adb exec-out screencap -p > shot.png` |
| Logs | `adb logcat -d --pid=$(adb shell pidof <app id>)` |

A debug build replaces the store build on a phone. Say which build is on it afterwards.

**Emulator.**

- Start: `emulator -avd <name> -no-snapshot -no-audio -no-boot-anim -gpu swiftshader_indirect`.
- Wait until `adb shell getprop sys.boot_completed` prints 1.
- Grant permissions before the first start: `adb shell pm grant <app id> <permission>`.
- Run one at a time. With two, put `-s emulator-<port>` on every adb command, and read the port from
  `adb devices`, because it is assigned at boot.
- On Windows, run adb in PowerShell. Git Bash rewrites paths such as `/sdcard`.

**A web view inside the app.** The build must allow web debugging.

1. Find the process: `adb shell pidof <app id>`.
2. `adb forward tcp:9222 localabstract:webview_devtools_remote_<pid>`. Repeat both steps after every
   restart of the app, because the number changes.
3. Drive it with `tools/cdp.mjs` in this toolkit, which needs only Node 22. Its first lines list the
   commands. It works for any Chromium with a debugging port.

## Messages that disappear

A toast can be gone before a screenshot. Before the click, run this in the page:

```js
window.__toasts = [];
new MutationObserver((changes) => changes.forEach((change) => change.addedNodes.forEach((node) => {
  const text = node.textContent?.trim();
  if (text) window.__toasts.push(text);
}))).observe(document.body, { childList: true, subtree: true });
```

After the click, read `window.__toasts`.

## Windows apps with WebView2

WebView2 is Chromium, so Playwright can attach to it.

1. Quit any running copy of the app. The port only opens in a process started with it.
2. Set `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS` to `--remote-debugging-port=9222` and start the app.
3. Wait until `http://127.0.0.1:9222/json/version` answers.
4. Attach with `p.chromium.connect_over_cdp("http://127.0.0.1:9222")` and pick the app's page.
5. Drive it with the web patterns above. `browser.close()` only disconnects.
6. Afterwards, clear the variable and restart the app without the port.

Native parts, such as a file picker or a system dialog, are out of reach.

## iOS Simulator

- List devices with `xcrun simctl list devices`, and boot one with `xcrun simctl boot <UDID>`.
- Install and start: `xcrun simctl install <UDID> <path to .app>`, then
  `xcrun simctl launch <UDID> <bundle id>`.
- Open a deep link: `xcrun simctl openurl <UDID> "<scheme>://..."`.
- Screenshot: `xcrun simctl io <UDID> screenshot shot.png`.
- Tapping needs an iOS Simulator tool in the session. Without one, say that taps are not checked.

## What only the user checks

- Real purchases and subscriptions in the stores.
- Push notifications on a real device.
- A subjective look at a new screen.
