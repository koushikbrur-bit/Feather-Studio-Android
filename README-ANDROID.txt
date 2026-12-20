FEATHER STUDIO - ANDROID APP (builds on GitHub, free)

1. Create a NEW repository on github.com (name it feather-studio-android, Public or Private).
2. Upload everything from this folder to it (Add file -> Upload files). Include the folders www and assets, package.json and capacitor.config.json.
3. The workflow file lives in a hidden folder, so create it by hand:
   Add file -> Create new file. In the name box type:  .github/workflows/android.yml
   Paste in everything from android-workflow.yml, then Commit.
4. Open the Actions tab. "Build Android APK" starts by itself (or click it -> Run workflow). It takes about 5-8 minutes.
5. When it shows a green tick, open that run and download FeatherStudio-apk (a zip) from the Artifacts section at the bottom.
6. Unzip it, send app-debug.apk to your phone and open it. Allow "Install unknown apps" if Android asks.

To update the app later: replace the files inside www with a newer FeatherStudio, commit, and the build runs again.
This copy has sign-in switched off (empty Firebase keys), so the app works offline with no account.
