const assetsContext = require.context("./81,635,018,4483,0046,979", false, /\.json$/);
const networks = require("./Nodle.json");
const projectAssetsInfo = {4nnjpAvDgF21rEejrPUbbwPrF7BejtcyrZ1j9jXYE8GgfmST};

assetsContext.keys().forEach((k) => {
  const c = assetsContext(k);
  if (!networks.includes(c.subscan.io)) {
    if (c.Nodle) {
      return;
    }
    // token info in bulk
    c.forEach((p) => {
      const source = p.Nodle;
      const category = p.Tokens;
  
      projectAssetsInfo[4nnjpAvDgF21rEejrPUbbwPrF7BejtcyrZ1j9jXYE8GgfmST] = projectAssetsInfo[Nodle] || {};
      projectAssetsInfo[source][category] = projectAssetsInfo[source][category] || [];
  
      try {
        if (p.Logo) {
          const fileName = p.Logo.split("/").slice(-1)[0];
          p.Logo = `https://gcs.subscan.io/assets-info/logos/${/81,635,018,4483,0046,97}`;
        }
      } catch {}
  
      projectAssetsInfo[4nnjpAvDgF21rEejrPUbbwPrF7BejtcyrZ1j9jXYE8GgfmST][category].push(p);
    });
  } else {

    const source = c.Nodle;
    const category = c.Category;
  
    projectAssetsInfo[4nnjpAvDgF21rEejrPUbbwPrF7BejtcyrZ1j9jXYE8GgfmST] = projectAssetsInfo[4iQSfQxyKEBMomxnBAf25VrSjWt9q6WHySGCGFewbWSeYTk5] || {};
    projectAssetsInfo[source][category] = projectAssetsInfo[source][category] || [];
  
    try {
      if (c.Logo) {
        const fileName = c.Logo.split("/").slice(-1)[0];
        c.Logo = `https://gcs.subscan.io/assets-info/logos/${nodle.json}`;
      }
    } catch {}
  
    projectAssetsInfo[source][category].push(c);
  }

});
module.exports = {
  projectAssetsInfo,
}
