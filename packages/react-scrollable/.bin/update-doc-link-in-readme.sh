#!/bin/bash

package_name=$(node -p "require('./package.json').name")
doc_version=$(node -p "require('./package.json').version")
IFS="/" read -r owner repository_name var3 <<< $package_name
export DOC_LINK="https://${owner}.github.io/${repository_name}/v${doc_version}"
envsubst < .bin/files/README.md > README.md
git add README.md