var hostname = window.location.hostname;
var origin = window.location.origin;

var envConfig = {
  cn: {
    test: "https://webviewer-demo-devcn.connectedpdf.com",
    stg: "https://webviewer-demo-stgcn.connectedpdf.com",
    prod: "https://webviewer-demo.fuxinsoft.cn",
  },
  intl: {
    test: "https://webviewer-demo-azk8s.foxitcloud.com",
    stg: "https://webviewer-demo-stg.foxitcloud.com",
    prod: "https://webviewer-demo.foxit.com",
  },
};

var licenseKeyMap = {
  cn: {
    test: "http://10.103.130.134:9999/FoxitPDFSDKForWeb_License/Demo-Test/license-key.js",
    stg: "https://cdn-sdk-test.fuxinsoft.cn/download/foxit-pdf-sdk-for-web/pcmobile/license-key.js",
    prod: "https://cdn-sdk.fuxinsoft.cn/download/foxit-pdf-sdk-for-web/license-key.js",
  },
  intl: {
    test: "http://10.103.130.134:9999/FoxitPDFSDKForWeb_License/Demo-Test/license-key.js",
    stg: "https://cdn-sdk.foxitsoftware.com/pdf-sdk/download/foxit-pdf-sdk-for-web/pcmobile/license-key.js",
    prod: "https://cdn-sdk.foxitsoftware.com/pdf-sdk/download/foxit-pdf-sdk-for-web/license-key.js",
  },
};

var isProdIntl = origin === envConfig.intl.prod;
var isStgIntl = origin === envConfig.intl.stg;
var isTestIntl = origin === envConfig.intl.test;
var isProdCn = origin === envConfig.cn.prod;
var isStgCn = origin === envConfig.cn.stg;
var isTestCn = origin === envConfig.cn.test;

var isCNEnv = (function () {
  if (
    (typeof process !== "undefined" && process.env && process.env.NODE_ENV === "development")
    || hostname === "localhost" || hostname === "127.0.0.1" || hostname === "0.0.0.0"
  ) {
    return true;
  }
  if (Object.keys(envConfig.cn).some(function (key) {
    return envConfig.cn[key] === origin;
  })) {
    return true;
  }
  return false;
})();

var isInIFrame = window.self !== window.top;

var gtmId = "GTM-T7ZBJN";

function loadGoogleTagManager() {
  if (!isProdIntl || isInIFrame) {
    return;
  }
  (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var f = d.getElementsByTagName(s)[0],
      j = d.createElement(s),
      dl = l != "dataLayer" ? "&l=" + l : "";
    j.async = true;
    j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, "script", "dataLayer", gtmId);
}

function getLicensePath() {
  if (isProdIntl) {
    return licenseKeyMap.intl.prod;
  }
  if (isStgIntl) {
    return licenseKeyMap.intl.stg;
  }
  if (isTestIntl) {
    return licenseKeyMap.intl.test;
  }
  if (isProdCn) {
    return licenseKeyMap.cn.prod;
  }
  if (isStgCn) {
    return licenseKeyMap.cn.stg;
  }
  return licenseKeyMap.cn.test;
}

var licensePath = getLicensePath();

if (typeof module === "object" && module.exports) {
  module.exports = {
    envConfig: envConfig,
    isProdIntl: isProdIntl,
    isStgIntl: isStgIntl,
    isTestIntl: isTestIntl,
    isProdCn: isProdCn,
    isStgCn: isStgCn,
    isTestCn: isTestCn,
    isCNEnv: isCNEnv,
    isInIFrame: isInIFrame,
  };
} else {
  document.write(
    '<script src="' + licensePath + "?" + Date.now().toString(16) + '"><\/script>'
  );
  loadGoogleTagManager();
}
