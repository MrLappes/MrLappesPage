// The only place an app link is written.
export const appLinks = {
  testerGroupUrl: 'https://groups.google.com/g/platepal-app-testers', // optional; step 1 is hidden while null
  tracker: {
    packageId: 'com.platepal.platepaltracker', testing: true,
    optInUrl: 'https://play.google.com/apps/testing/com.platepal.platepaltracker',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.platepal.platepaltracker',
  },
  platepal: {
    packageId: 'com.lappalis.plate_pal', testing: true,
    optInUrl: 'https://play.google.com/apps/testing/com.lappalis.plate_pal',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.lappalis.plate_pal',
    webUrl: 'https://use.plate-pal.de', webCreatePlate: false,
  },
}

export function isTesting(app) {
  return appLinks[app]?.testing === true
}

export function testerPageUrl(app) {
  return `https://plate-pal.de/go/test/${app}`
}

export function testerSteps(app) {
  if (!isTesting(app)) return []
  const steps = []
  if (appLinks.testerGroupUrl) steps.push({ id: 'group', url: appLinks.testerGroupUrl })
  steps.push({ id: 'optIn', url: appLinks[app].optInUrl })
  steps.push({ id: 'install', url: appLinks[app].storeUrl })
  return steps
}

export function installUrl(app) {
  return isTesting(app) ? testerPageUrl(app) : appLinks[app].storeUrl
}
