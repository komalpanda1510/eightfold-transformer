function projectOutput(profile, config) {
  const output = {};

  config.fields.forEach((field) => {
    output[field.path] = profile[field.path];
  });

  if (config.include_confidence) {
    output.overall_confidence = profile.overall_confidence;
  }

  return output;
}

module.exports = projectOutput;