// Paste your Firebase web app settings here (see SETUP.md).
// While apiKey is empty, the studio runs in demo mode and counts nobody.
window.FEATHER_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },
  // Drive: Google Drive + OneDrive (see SETUP.md section 4). Leave empty to hide connecting.
  // Optional: a free Pixabay key (pixabay.com/api/docs) adds more photos to the Photos tab. Leave empty to use Openverse only.
  media: { pixabay: "" },
  drive: {
    google: { clientId: "", apiKey: "", appId: "" },
    microsoft: { clientId: "" }
  }
};
