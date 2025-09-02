const { promisify } = require('util')
const dateFormat = require('dateformat')
const path = require('path')
const TEMPLATE_DIR = path.join(__dirname, 'templates')
const readFileAsync = promisify(require('fs').readFile)
const template = readFileAsync(path.join(TEMPLATE_DIR, '/default-template.hbs'))
const commitTemplate = readFileAsync(path.join(TEMPLATE_DIR,'/commit-template.hbs'))
module.exports = {

  branches: [
    "master",
    "main",
    {
      name: 'develop',
      prerelease: true
    }
  ],
  plugins: [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",,
    [
      "@semantic-release/exec",
      {
        "prepareCmd": "bump2version --new-version ${nextRelease.version} ${nextRelease.type} --verbose && python -m build",
        "successCmd": 'echo "Release ${nextRelease.version} published successfully"'
      }
    ],
    [
      "@semantic-release/changelog",
      {
        "changelogFile": "PRERELEASE-CHANGELOG.md",
        "changelogTitle": ['# Gitmoji Prerelease Changelog', process.env.REPO_NAME, '\uD83C\uDF88'].join(' ')
      }
    ],
    [
      "@semantic-release/git",
      {
        assets: [
          "PRERELEASE-CHANGELOG.md"
        ],
        message: [
          ':bookmark: ${nextRelease.version} [skip ci]'
        ].join('')
      }
    ]
  ],
  tagFormat: '${version}'
}