"""Patch the generated Capacitor Android project in CI.

- Sets versionCode from the CI run number so every build installs as an update.
- Writes the release keystore from a GitHub secret and wires it into the release build.
"""
import base64
import os
import pathlib
import re

gradle = pathlib.Path("android/app/build.gradle")
text = gradle.read_text()

run_number = os.environ["GITHUB_RUN_NUMBER"]
text = re.sub(r"versionCode\s+\d+", f"versionCode {run_number}", text, count=1)
text = re.sub(r'versionName\s+"[^"]*"', f'versionName "1.0.{run_number}"', text, count=1)

keystore = pathlib.Path("android/app/release.keystore")
keystore.write_bytes(base64.b64decode(os.environ["ANDROID_KEYSTORE_B64"]))

signing = f"""
    signingConfigs {{
        release {{
            storeFile file('release.keystore')
            storePassword '{os.environ["ANDROID_KEYSTORE_PASSWORD"]}'
            keyAlias '{os.environ["ANDROID_KEY_ALIAS"]}'
            keyPassword '{os.environ["ANDROID_KEY_PASSWORD"]}'
        }}
    }}
"""
text = text.replace("android {", "android {" + signing, 1)
text = re.sub(
    r"(buildTypes\s*\{)",
    r"\1\n        release { signingConfig signingConfigs.release }",
    text,
    count=1,
)
gradle.write_text(text)
print(f"Patched build.gradle: versionCode={run_number}, release signing enabled")
