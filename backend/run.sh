#!/bin/bash

set -e

if [ ! -f .env ]; then
    echo "Error: .env file not found!"
    exit 1
fi

set -a
source .env
set +a

mvn spring-boot:run