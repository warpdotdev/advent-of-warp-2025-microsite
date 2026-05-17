function readPackage(pkg) {
  if (pkg.name === '@astrojs/language-server' && pkg.dependencies) {
    pkg.dependencies['volar-service-yaml'] = '0.0.71';
  }
  if (pkg.name === 'volar-service-yaml' && pkg.dependencies) {
    pkg.dependencies['yaml-language-server'] = '1.23.0';
  }
  if (pkg.name === 'yaml-language-server' && pkg.dependencies) {
    pkg.dependencies.yaml = '2.9.0';
  }
  return pkg;
}

module.exports = {
  hooks: {
    readPackage,
  },
};
